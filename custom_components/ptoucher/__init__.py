"""P-Toucher: Label fuer neue Geraete drucken."""
from __future__ import annotations

import asyncio
import json
import logging
import re
import time
from datetime import timedelta
from pathlib import Path
from urllib.parse import quote

import voluptuous as vol
from aiohttp import web
import homeassistant.helpers.config_validation as cv
from homeassistant.helpers.network import NoURLAvailableError, get_url

from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components import persistent_notification as pn
from homeassistant.components.http import HomeAssistantView, StaticPathConfig
from homeassistant.components.http.auth import async_sign_path
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, ServiceCall, callback
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store

from .const import (
    ACTION_PRINT,
    ACTION_SKIP,
    CONF_ADAPTER,
    CONF_ASK_ON_NEW,
    CONF_BASE_URL,
    CONF_FIELDS,
    CONF_NOTIFY_TARGETS,
    CONF_PRINTER_MAC,
    CONF_PRINTER_NAME,
    CONF_SHOW_SIDEBAR,
    DEFAULTS,
    DOMAIN,
    FRAME_KEYS,
    POS_KEYS,
    caps_for,
    FIELD_AREA,
    FIELD_ENTITY,
    FIELD_INTEGRATION,
    FIELD_APP,
    EXTRA_FIELDS,
    FIELD_NAME,
    FIELD_QR,
    NEW_DEVICE_DELAY,
    RETRY_SECONDS,
    PANEL_JS_URL,
    PANEL_URL,
    SEED_DAYS,
    SIGNAL_LAST_DEVICE,
    SIGNAL_UPDATE,
    LIVE_KEYS,
    CONF_COPIES,
    STORE_KEY,
    ALL_FIELDS,
    FONTS,
    LANGUAGES,
    DEFAULT_FONT,
    FONTS_URL,
    USER_FONT_PREFIX,
    USER_FONTS_URL,
)
from . import msgs, printer
from .printer import INIT, MAX_LINES, PrinterError, build_job, build_strip, check_status, power_get, power_set, power_supported, print_label, print_strip, query_status

_LOGGER = logging.getLogger(__name__)

USER_FONT_URL_LIFETIME = timedelta(hours=24)

def _dev_entry_ids(dev) -> list:
    """Config-Entry-ID eines Geraets."""
    cid = getattr(dev, "config_entry_id", None)
    return [cid] if cid else []

PLATFORMS = ["button", "switch", "number", "sensor", "select"]
DEFAULT_NAME_RE = re.compile(r"^0x[0-9a-fA-F]{16}$")


def _all_devices(reg) -> list:
    """Alle Geraeteeintraege, ohne die veraltete Mapping-Nutzung von reg.devices."""
    items = list(reg.devices)
    if items and isinstance(items[0], str):
        return [d for d in (reg.async_get(i) for i in items) if d is not None]
    return items


SUBENTRY_PRINTER = "printer"


def printer_kind(mac: str) -> str:
    """Art des Anschlusses: bt, usb (am Server), tcp (Netzwerk) oder browser."""
    mac = str(mac or "")
    if mac == "browser":
        return "browser"
    if mac.startswith("usb:"):
        return "usb"
    if mac.startswith("tcp:"):
        return "tcp"
    return "bt"


KIND_LABEL = {"bt": "Bluetooth", "browser": "Browser", "usb": "USB-Server", "tcp": "WLAN"}


def _base_name(name: str) -> str:
    base = str(name or "").strip()
    m = re.fullmatch(r"(.*?)\s*\((?:%s)(?: \d+)?\)" % "|".join(re.escape(v) for v in KIND_LABEL.values()), base)
    return (m.group(1) if m else base).strip() or "P-Touch"


def printer_title(name: str, mac: str, taken: list[str] | tuple = ()) -> str:
    """Geraetename mit Anschlussart dahinter, z. B. „PT-P710BT3643 (Bluetooth)“ oder „PT-P710BT (Browser)“.
    Gibt es den Namen schon, wird durchgezaehlt („… (Browser 2)“)."""
    lab = KIND_LABEL[printer_kind(mac)]
    base = _base_name(name)
    title = f"{base} ({lab})"
    n = 2
    while title in taken:
        title = f"{base} ({lab} {n})"
        n += 1
    return title


def title_fits(title: str, mac: str) -> bool:
    lab = KIND_LABEL[printer_kind(mac)]
    return bool(re.fullmatch(rf".+ \({re.escape(lab)}( \d+)?\)", str(title or "")))


def _is_bt_mac(mac: str) -> bool:
    return bool(re.fullmatch(r"(?:[0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}", str(mac or "")))


class JobTaken(Exception):
    """Ein anderer Browser druckt den Auftrag schon."""


def _manager(hass: HomeAssistant) -> "LabelManager | None":
    return hass.data.get(DOMAIN)


class LabelManager:
    """Fragt bei neuen Geraeten nach, fuehrt die Liste und druckt Labels."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.opts = {**DEFAULTS, **entry.options}
        self.last_device: str | None = None
        self.pending: set[str] = set()
        self.devices: dict[str, dict] = {}
        self._store = Store(hass, 1, STORE_KEY)
        self._lock = asyncio.Lock()
        self._unsubs = []
        self.queue: list[dict] = []
        # Verlauf eigener Labels (freie Zeilen + QR): bleibt, bis man ihn loescht
        self.custom: list[dict] = []
        # gedruckte eigene Labels und Kabellabel (Reiter Labels → Gedruckt)
        self.labels: list[dict] = []
        self.images: list[dict] = []
        self._job_no = 0
        self._wake = asyncio.Event()
        self.states: dict[str, dict] = {}
        self._subs = set(self.printer_ids())
        self._known_printers = self.printers()

    # ---------- Hilfen ----------
    @property
    def targets(self) -> list[str]:
        raw = self.opts.get(CONF_NOTIFY_TARGETS) or []
        if isinstance(raw, str):
            raw = raw.split(",")
        return [t.strip().removeprefix("notify.") for t in raw if t.strip()]

    def _relevant(self, dev) -> bool:
        if dev is None or dev.entry_type == dr.DeviceEntryType.SERVICE:
            return False
        return not any(i[0] == DOMAIN for i in dev.identifiers)

    def device_info(self, device_id: str):
        dev = dr.async_get(self.hass).async_get(device_id)
        if dev is None:
            return None
        lg = msgs.lang_of(self.hass, self.setting("language"))
        name = dev.name_by_user or dev.name or msgs.t(lg, "unknown")
        area = msgs.t(lg, "no_area")
        if dev.area_id:
            a = ar.async_get(self.hass).async_get_area(dev.area_id)
            if a:
                area = a.name
        url = f"{self.qr_base().rstrip('/')}/config/devices/device/{device_id}"
        return dev, name, area, url

    def entity_ids_of(self, device_id: str) -> list[str]:
        """Alle normalen, aktiven Entitaeten des Geraets (sonst alle), alphabetisch."""
        ents = [e for e in er.async_entries_for_device(er.async_get(self.hass), device_id)
                if e.entity_category is None and e.disabled_by is None]
        if not ents:
            ents = er.async_entries_for_device(er.async_get(self.hass), device_id)
        return sorted(e.entity_id for e in ents)

    def entity_id_of(self, device_id: str) -> str:
        ids = self.entity_ids_of(device_id)
        return ids[0] if ids else ""

    # Bekannte Apps (frueher Add-ons), die Geraete per MQTT anlegen: Kennung im Geraet -> Name
    APP_PREFIXES = {"zigbee2mqtt": "Zigbee2MQTT", "zwavejs": "Z-Wave JS UI", "zwave_js_ui": "Z-Wave JS UI",
                    "wmbusmeters": "wmbusmeters", "ebusd": "ebusd", "rtl433": "rtl_433", "rtl_433": "rtl_433",
                    "openmqttgateway": "OpenMQTTGateway", "theengs": "Theengs Gateway"}

    def _app(self, dev) -> str:
        """App, ueber die das Geraet kommt (z. B. Zigbee2MQTT), soweit erkennbar; sonst leer."""
        reg = dr.async_get(self.hass)
        seen = set()
        d = dev
        while d is not None and d.id not in seen:
            seen.add(d.id)
            # manche Integrationen liefern Kennungen mit mehr (oder weniger) als zwei Teilen
            for ident in d.identifiers:
                low = str(ident[1]).lower() if len(ident) > 1 else ""
                for pre, name in self.APP_PREFIXES.items():
                    if low.startswith(pre):
                        return name
            for txt in (str(d.model or ""), str(d.name or ""), str(d.manufacturer or "")):
                for pre, name in self.APP_PREFIXES.items():
                    if pre in txt.lower().replace(" ", "").replace("-", ""):
                        return name
            d = reg.async_get(d.via_device_id) if d.via_device_id else None
        # App-Geraet selbst (Integration „Supervisor“)
        for eid in _dev_entry_ids(dev):
            e = self.hass.config_entries.async_get_entry(eid)
            if e and e.domain == "hassio":
                return dev.name or ""
        return ""

    def _integration(self, dev) -> str:
        for eid in _dev_entry_ids(dev):
            e = self.hass.config_entries.async_get_entry(eid)
            if e:
                return e.title if e.domain == "mqtt" else e.domain
        return ""

    async def _save(self) -> None:
        await self._store.async_save({
            "devices": self.devices,
            "queue": self.queue,
            "custom": self.custom,
            "labels": self.labels,
            "images": self.images,
            "job_no": self._job_no,
        })

    # ---------- Start/Stopp ----------
    async def async_start(self) -> None:
        # Bilder und Icons fuer Labels liegen unter /config/ptoucher/images
        printer.IMAGE_DIR = Path(self.hass.config.path("ptoucher", "images"))
        data = await self._store.async_load()
        if data is None:
            # Uebernahme aus der frueheren Fassung (Domain ptouch_label)
            data = await Store(self.hass, 1, "ptouch_label.devices").async_load()
        if data is None:
            # erster Start: Geraete der letzten Tage uebernehmen
            cutoff = time.time() - SEED_DAYS * 86400
            for dev in _all_devices(dr.async_get(self.hass)):
                created = getattr(dev, "created_at", None)
                ts = created.timestamp() if created else 0
                if ts >= cutoff and self._relevant(dev):
                    self.devices[dev.id] = {"added": ts, "printed": False, "hidden": False}
            await self._save()
        else:
            self.devices = data.get("devices", {})
            self.queue = data.get("queue", [])
            self.custom = data.get("custom", [])
            self.labels = data.get("labels", [])
            if "labels" not in data:
                # erste Fassung mit dieser Liste: fertige eigene Labels und Kabellabel aus der Warteschlange uebernehmen
                for j in self.queue:
                    if j.get("status") == "fertig" and (j.get("custom") or j.get("cable")):
                        self._remember_label(j, j.get("done") or j.get("created") or time.time())
            self.images = data.get("images", [])
            if "custom" not in data:
                # erste Fassung mit Verlauf: bisher gedruckte eigene Labels aus der Warteschlange uebernehmen
                for j in self.queue:
                    if (j.get("status") == "fertig" and not j.get("device_id") and not j.get("cable")
                            and not j.get("items") and (j.get("lines") or j.get("url"))):
                        self._remember_custom(j)
            self._job_no = data.get("job_no", 0)
            # Nach einem Neustart nichts von selbst drucken: offene Auftraege warten, bis man sie mit "Erneut" anstoesst
            for j in self.queue:
                if j.get("status") in ("druckt", "wartet") and not j.get("via"):
                    j["status"] = "Fehler"
                    j["error"] = "Nach einem Neustart angehalten – mit „Erneut“ drucken."
        # Alte Einstellungen bereinigen: Schnittarten und Neue-Geraete-Modi schliessen sich aus.
        # Es bleibt, was schon bisher galt: Halbschnitt vor ganzem Schnitt, Sofortdruck vor Nachfragen.
        # Schrift gibt es nicht mehr (z. B. aus einer frueheren Fassung): zurueck zur Standardschrift
        if not font_valid(self.setting("font") or DEFAULT_FONT):
            await self.set_option("font", DEFAULT_FONT)
        if self.setting("auto_cut") and self.setting("half_cut"):
            await self.set_option("half_cut", True)
        if self.setting("auto_print") and self.setting(CONF_ASK_ON_NEW):
            await self.set_option("auto_print", True)
        self._unsubs.append(
            self.hass.bus.async_listen(dr.EVENT_DEVICE_REGISTRY_UPDATED, self._on_device)
        )
        self._unsubs.append(
            self.hass.bus.async_listen("mobile_app_notification_action", self._on_action)
        )
        from homeassistant.helpers.event import async_track_time_interval
        from datetime import timedelta
        self._unsubs.append(async_track_time_interval(self.hass, self._cleanup, timedelta(hours=1)))
        self.entry.async_create_background_task(self.hass, self._cleanup(), "ptoucher_cleanup")
        self.entry.async_create_background_task(self.hass, self._worker(), "ptoucher_spooler")
        self.entry.async_create_background_task(self.hass, self._first_check(), "ptoucher_first_check")

    async def _first_check(self) -> None:
        """Gleich nach dem Start einmal Status und Bandbreite abfragen."""
        await asyncio.sleep(5)
        try:
            await self.check_printer()
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Erste Statusabfrage: %s", err)

    def stop(self) -> None:
        for u in self._unsubs:
            u()
        self._unsubs.clear()
        self._mqtt_stop()

    # ---------- Schnittstelle fuer andere Programme (MQTT) ----------
    def _mqtt_stop(self) -> None:
        for u in getattr(self, "_mqtt_unsubs", []):
            u()
        self._mqtt_unsubs = []

    def mqtt_base(self) -> str:
        return str(self.setting("mqtt_topic") or "ptoucher").strip("/")

    async def mqtt_update(self) -> None:
        """MQTT ein- oder ausschalten: lauscht auf <thema>/print, /print_device und /print_cable."""
        self._mqtt_stop()
        if not self.setting("mqtt_enabled"):
            return
        if "mqtt" not in self.hass.config.components:
            _LOGGER.warning("P-Toucher: MQTT ist eingeschaltet, aber in Home Assistant ist keine MQTT-Integration eingerichtet")
            return
        from homeassistant.components import mqtt

        base = self.mqtt_base()
        for cmd in ("print", "print_device", "print_cable"):
            self._mqtt_unsubs.append(await mqtt.async_subscribe(
                self.hass, f"{base}/{cmd}", self._mqtt_handler(cmd)))
        await self._mqtt_send("status", {"online": True})

    def _mqtt_handler(self, cmd: str):
        @callback
        def _handle(msg) -> None:
            self.hass.async_create_task(self._on_mqtt(cmd, msg.payload))
        return _handle

    async def _mqtt_send(self, sub: str, data: dict) -> None:
        if not self.setting("mqtt_enabled") or "mqtt" not in self.hass.config.components:
            return
        from homeassistant.components import mqtt
        try:
            await mqtt.async_publish(self.hass, f"{self.mqtt_base()}/{sub}", json.dumps(data, ensure_ascii=False),
                                     retain=sub == "status")
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("MQTT senden fehlgeschlagen: %s", err)

    def mqtt_job(self, job: dict) -> None:
        """Stand eines Auftrags auf <thema>/job melden (fuer Programme, die drucken lassen)."""
        state = {"wartet": "queued", "druckt": "printing", "fertig": "printed", "Fehler": "error"}.get(job.get("status"), job.get("status"))
        self.hass.async_create_task(self._mqtt_send("job", {
            "job": job.get("id"), "state": state, "error": job.get("error") or "", "ref": job.get("ref") or ""}))

    async def _on_mqtt(self, cmd: str, payload) -> None:
        """Druckauftrag aus MQTT. Nutzlast: JSON, oder bei print einfach Text (Zeilen mit | trennen)."""
        if isinstance(payload, bytes):
            payload = payload.decode("utf-8", "replace")
        try:
            data = json.loads(payload) if str(payload).strip().startswith("{") else {"text": str(payload)}
        except ValueError:
            data = {"text": str(payload)}
        ref = str(data.get("ref") or "")[:64]
        common = {"copies": data.get("copies"), "printer": data.get("printer") or None,
                  "opts": data.get("options") or data.get("opts")}
        job = None
        try:
            if cmd == "print":
                lines = data.get("lines")
                if lines is None:
                    lines = str(data.get("text") or "").replace("\n", "|").split("|")
                job = self.enqueue_custom([str(x) for x in lines][:printer.MAX_LINES], str(data.get("qr") or ""), **common)
            elif cmd == "print_device":
                did = str(data.get("device_id") or "")
                if not did and data.get("entity_id"):
                    ent = er.async_get(self.hass).async_get(str(data["entity_id"]))
                    did = ent.device_id if ent and ent.device_id else ""
                if did:
                    job = self.enqueue(did, data.get("fields"), copies=common["copies"],
                                       printer=common["printer"], opts=common["opts"])
            elif cmd == "print_cable":
                job = self.enqueue_custom([], None, {"text": data.get("text"), "diameter": data.get("diameter", 6),
                                                     "kind": data.get("kind", "flag"), "qr": data.get("qr")}, **common)
        except Exception as err:  # noqa: BLE001
            await self._mqtt_send("job", {"job": None, "state": "rejected", "error": str(err), "ref": ref})
            return
        if job is None:
            await self._mqtt_send("job", {"job": None, "state": "rejected", "error": "nothing to print", "ref": ref})
            return
        job["ref"] = ref
        self.mqtt_job(job)

    # ---------- neue Geraete ----------
    @callback
    def _on_device(self, event: Event) -> None:
        action = event.data.get("action")
        device_id = event.data.get("device_id")
        if action == "remove" and device_id in self.devices:
            self.devices.pop(device_id, None)
            self.hass.async_create_task(self._save())
            return
        if action != "create":
            return
        self.entry.async_create_background_task(
            self.hass, self._handle_new(device_id), "ptoucher_new"
        )

    async def _handle_new(self, device_id: str) -> None:
        await asyncio.sleep(NEW_DEVICE_DELAY)
        info = self.device_info(device_id)
        if info is None or not self._relevant(info[0]):
            return
        # Geraete ohne Entitaet (z. B. WLAN-Geraete, die nur die Fritzbox gesehen hat) ignorieren.
        # Manche Integrationen legen die Entitaeten erst kurz nach dem Geraet an: bis zu 60 s warten.
        ent_reg = er.async_get(self.hass)
        for _ in range(12):
            if er.async_entries_for_device(ent_reg, device_id, include_disabled_entities=True):
                break
            await asyncio.sleep(5)
        else:
            return
        info = self.device_info(device_id)
        if info is None:
            return
        _dev, name, area, _url = info
        self.devices[device_id] = {"added": time.time(), "printed": False, "hidden": False}
        await self._save()
        self.last_device = device_id
        async_dispatcher_send(self.hass, SIGNAL_LAST_DEVICE, name)
        if self.setting("auto_print"):
            # Vollautomatisch: jedes neue Geraet sofort drucken (Option, Standard aus)
            self.enqueue(device_id)
            return
        if not self.setting(CONF_ASK_ON_NEW):
            return
        self.pending.add(device_id)
        tag = f"ptouch_{device_id}"
        lg = msgs.lang_of(self.hass, self.setting("language"))
        msg = msgs.t(lg, "new", name=name, area=area)
        if not _dev.name_by_user and DEFAULT_NAME_RE.match(_dev.name or ""):
            msg += msgs.t(lg, "tip")
        for target in self.targets:
            try:
                await self.hass.services.async_call(
                    "notify",
                    target,
                    {
                        "title": msgs.t(lg, "title"),
                        "message": msg,
                        "data": {
                            "tag": tag,
                            "url": f"/{PANEL_URL}?print={device_id}",
                            "clickAction": f"/{PANEL_URL}?print={device_id}",
                            "actions": [
                                {"action": ACTION_PRINT + device_id, "title": msgs.t(lg, "print")},
                                {"action": ACTION_SKIP + device_id, "title": msgs.t(lg, "no")},
                            ],
                        },
                    },
                    blocking=False,
                )
            except Exception as err:  # noqa: BLE001
                _LOGGER.warning("Benachrichtigung an %s fehlgeschlagen: %s", target, err)
        pn.async_create(
            self.hass,
            f"{msg}\n\n" + msgs.t(lg, "link_print", url=PANEL_URL, dev=device_id),
            title=msgs.t(lg, "title"),
            notification_id=tag,
        )

    async def _on_action(self, event: Event) -> None:
        action = event.data.get("action") or ""
        if action.startswith(ACTION_PRINT):
            device_id, do_print = action[len(ACTION_PRINT):], True
        elif action.startswith(ACTION_SKIP):
            device_id, do_print = action[len(ACTION_SKIP):], False
        else:
            return
        if device_id not in self.pending:
            return  # schon von einem anderen Geraet beantwortet
        self.pending.discard(device_id)
        await self._clear(device_id)
        if do_print:
            self.enqueue(device_id)

    async def _clear(self, device_id: str) -> None:
        tag = f"ptouch_{device_id}"
        for target in self.targets:
            try:
                await self.hass.services.async_call(
                    "notify",
                    target,
                    {"message": "clear_notification", "data": {"tag": tag}},
                    blocking=False,
                )
            except Exception:  # noqa: BLE001
                pass
        pn.async_dismiss(self.hass, tag)

    # ---------- Einstellungen ----------
    def qr_base(self) -> str:
        """Adresse fuer QR-Codes: eigene Adresse oder interne Adresse von Home Assistant."""
        if self.setting("url_mode") == "custom" and (self.setting("custom_url") or "").strip():
            return self.setting("custom_url").strip()
        try:
            return get_url(self.hass, allow_external=False, allow_cloud=False)
        except NoURLAvailableError:
            return self.opts.get(CONF_BASE_URL) or "http://homeassistant.local:8123"

    def setting(self, key):
        return self.opts.get(key, DEFAULTS.get(key))

    async def set_option(self, key: str, value) -> None:
        """Einstellung dauerhaft speichern, ohne die Integration neu zu laden."""
        new = {key: value}
        # Ganzer Schnitt und Halbschnitt schliessen sich aus
        if key in ("auto_cut", "half_cut") and value:
            new["half_cut" if key == "auto_cut" else "auto_cut"] = False
        # Neue Geraete: entweder sofort drucken oder nachfragen
        if key in ("auto_print", CONF_ASK_ON_NEW) and value:
            new[CONF_ASK_ON_NEW if key == "auto_print" else "auto_print"] = False
        self.opts.update(new)
        self.hass.config_entries.async_update_entry(
            self.entry, options={**self.entry.options, **new}
        )
        if key.startswith("keep_"):
            self.hass.async_create_task(self._cleanup())
        if key in ("mqtt_enabled", "mqtt_topic"):
            await self.mqtt_update()
        if key == CONF_SHOW_SIDEBAR:
            frontend.async_remove_panel(self.hass, PANEL_URL, warn_if_unknown=False)
            await _setup_panel(self.hass, bool(value))
        self.notify()

    @callback
    def notify(self) -> None:
        async_dispatcher_send(self.hass, SIGNAL_UPDATE)

    # ---------- Drucker (je Drucker ein Untereintrag) ----------
    def printers(self) -> list[dict]:
        out = []
        for sid, sub in self.entry.subentries.items():
            if sub.subentry_type != SUBENTRY_PRINTER:
                continue
            d = sub.data
            mac = str(d.get("mac") or "")
            out.append({"id": sid, "name": sub.title or d.get("name") or "P-Touch", "mac": mac,
                        "adapter": str(d.get("adapter") or ""), "kind": printer_kind(mac)})
        return out

    def rename_printer(self, pid: str, product: str) -> None:
        """Browser kennt jetzt den echten Geraetenamen: im Druckernamen nachtragen."""
        sub = self.entry.subentries.get(pid)
        product = re.sub(r"[^\w .\-]", "", str(product or "")).strip()[:40]
        if sub is None or not product:
            return
        if _base_name(sub.title) == product:
            return
        taken = [s.title for k, s in self.entry.subentries.items() if k != pid]
        want = printer_title(product, sub.data.get("mac"), taken)
        self.hass.config_entries.async_update_subentry(self.entry, sub, title=want, data={**sub.data, "name": want})
        dev = dr.async_get(self.hass).async_get_device_by_identifier(
            (DOMAIN, f"{self.entry.entry_id}_{pid}"), self.entry.entry_id)
        if dev:
            dr.async_get(self.hass).async_update_device(dev.id, name=want)

    def printer_ids(self) -> list[str]:
        return [p["id"] for p in self.printers()]

    def settings_for(self, job: dict, prn: dict | None = None) -> dict:
        """Druckeinstellungen fuer einen Auftrag; was der Drucker nicht kann, bleibt aus."""
        st = {**self.print_settings(), **(job.get("opts") or {})}
        prn = prn or self.printer(job.get("printer")) or self.printer() or {}
        caps = caps_for(prn.get("name", ""))
        # Halbschnitt gewuenscht, aber der Drucker kann nur ganz schneiden: dann ganz schneiden statt gar nicht
        if st.get("half_cut") and not caps.get("half_cut", True) and caps.get("auto_cut", True):
            st["auto_cut"] = True
        for f, ok in caps.items():
            if not ok:
                st[f] = False
        return st

    def printer(self, pid: str | None = None) -> dict | None:
        """Drucker nach ID; ohne ID der Standarddrucker (sonst der erste)."""
        ps = self.printers()
        if not ps:
            return None
        if pid:
            return next((p for p in ps if p["id"] == pid), None)
        want = self.setting("default_printer")
        return next((p for p in ps if p["id"] == want), ps[0])

    async def power(self, pid: str, values: dict | None = None) -> dict:
        """Abschaltzeit eines Druckers am Home-Assistant-Server lesen oder (mit values) schreiben."""
        p = self.printer(pid)
        if not p:
            raise PrinterError("Drucker nicht gefunden")
        if p["kind"] == "browser" or not power_supported(p["name"]):
            raise PrinterError("Bei diesem Drucker nicht möglich")
        if any(j["status"] == "druckt" and j.get("printer") == p["id"] for j in self.queue):
            raise PrinterError("Der Drucker druckt gerade")
        async with self._lock:
            if values is None:
                return await self.hass.async_add_executor_job(power_get, p["mac"], p["adapter"])
            return await self.hass.async_add_executor_job(power_set, p["mac"], p["adapter"], values)

    def tape_mm(self, pid: str | None) -> int | None:
        """Breite des eingelegten Bands in mm, soweit bekannt."""
        mm = (self.state(pid or (self.printer() or {}).get("id")) or {}).get("width_mm")
        return mm if mm in printer.TAB else None

    def tape_info(self, pid: str | None) -> dict:
        """Eingelegtes Band und die dafuer empfohlene Zeilenzahl."""
        mm = self.tape_mm(pid)
        return {"tape_mm": mm, "max_lines": printer.max_lines_mm(mm)}

    def state(self, pid: str | None) -> dict:
        return self.states.get(pid or "", {"ok": None, "text": "noch nicht geprueft", "at": 0})

    def set_state(self, pid: str | None, st: dict) -> None:
        if pid:
            self.states[pid] = st

    @property
    def printer_state(self) -> dict:
        """Status des Standarddruckers (fuer die Kopfzeile)."""
        p = self.printer()
        return self.state(p["id"] if p else None)

    def _resolve(self, printer: str | None, via: str | None) -> tuple[str, str]:
        """Drucker-ID und Weg eines neuen Auftrags."""
        p = self.printer(printer) if printer else self.printer()
        if p is None and printer:
            p = self.printer()
        pid = p["id"] if p else ""
        if p and p["kind"] == "browser":
            return pid, "browser"
        return pid, (via or "")

    def field_order(self) -> list[str]:
        base = [FIELD_NAME, FIELD_ENTITY, FIELD_AREA, FIELD_INTEGRATION, FIELD_APP]
        order = [f for f in (self.setting("field_order") or []) if f in base]
        return list(dict.fromkeys(order)) + [f for f in base if f not in order]

    def print_settings(self) -> dict:
        return {k: self.setting(k) for k in ("auto_cut", "half_cut", "chain", "margin_mm", "font", "trail_mm", "max_len_mm", "orientation", "frame", "high_res", "mirror", "invert", "image", "image_pos", "qr_pos")}

    # ---------- Spooler ----------
    def lines_for(self, device_id: str, fields: list[str], texts: dict | None = None):
        info = self.device_info(device_id)
        if info is None:
            return None
        dev, name, area, url = info
        texts = texts or {}
        name = (texts.get("name") or "").strip() or name
        area = (texts.get("area") or "").strip() or area
        lines = []
        # Reihenfolge der Zeilen wie in den Einstellungen festgelegt (QR-Code steht immer daneben)
        for f in self.field_order():
            if f not in fields:
                continue
            if f == FIELD_NAME:
                lines.append(name)
            elif f == FIELD_ENTITY:
                lines.append((texts.get("entity") or "").strip() or self.entity_id_of(device_id))
            elif f == FIELD_AREA:
                lines.append(area)
            elif f == FIELD_INTEGRATION:
                lines.append((texts.get("integration") or "").strip() or self._integration(dev))
            elif f == FIELD_APP:
                app = (texts.get("app") or "").strip() or self._app(dev)
                if app:
                    lines.append(app)
        # Freie Zusatzzeilen (angehakt und mit Text)
        for f in EXTRA_FIELDS:
            if f in fields and (texts.get(f) or "").strip():
                lines.append(texts[f].strip())
        return name, lines, (url if FIELD_QR in fields else None)

    def _copies(self, copies) -> int:
        return max(1, min(20, int(copies or self.setting(CONF_COPIES) or 1)))

    def _push(self, job: dict, printer: str | None = None, via: str = "") -> dict:
        """Neuen Auftrag anlegen und in die Warteschlange stellen."""
        self._job_no += 1
        job = {"id": self._job_no, "device_id": "", "url": None, "status": "wartet",
               "error": "", "created": time.time(), "tries": 0, "copies": 1, **job}
        job["printer"], job["via"] = self._resolve(printer, via)
        self.queue.append(job)
        self._wake.set()
        self.notify()
        self.hass.async_create_task(self._save())
        return job

    def enqueue_feed(self, printer: str | None = None, via: str = "") -> dict:
        """Nur Vorschub und Schnitt: kurzes leeres Label nach Kettendruck. Der Drucker schneidet dabei das haengende
        Label ab; das leere Stueck selbst wird nicht abgeschnitten (Kettendruck), es bleibt als Vorlauf fuers naechste Label."""
        lg = msgs.lang_of(self.hass, self.setting("language"))
        return self._push({"name": msgs.t(lg, "feed_cut"), "lines": [], "url": None, "feed": True,
                           "opts": {"auto_cut": True, "half_cut": False, "chain": True, "invert": False,
                                    "high_res": False, "mirror": False, "image": "", "frame": "none",
                                    "margin_mm": 1.0, "trail_mm": 0.0, "max_len_mm": 0.0}}, printer, via)

    def enqueue(self, device_id: str, fields: list[str] | None = None,
                texts: dict | None = None, opts: dict | None = None,
                copies: int | None = None, via: str = "", printer: str | None = None) -> dict | None:
        fields = fields or self.opts.get(CONF_FIELDS) or DEFAULTS[CONF_FIELDS]
        res = self.lines_for(device_id, fields, texts)
        if res is None:
            return None
        name, lines, url = res
        if not lines and not url:
            return None
        if device_id in self.pending:
            self.pending.discard(device_id)
            self.hass.async_create_task(self._clear(device_id))
        return self._push({
            "device_id": device_id, "name": name, "lines": lines, "url": url,
            "copies": self._copies(copies), "opts": clean_job_opts(opts),
            # fuer „Erneut drucken“: so wurde das Label zusammengestellt
            "fields": list(fields), "texts": dict(texts or {}),
        }, printer, via)

    def enqueue_custom(self, lines: list[str], qr: str | None, cable: dict | None = None,
                       copies: int | None = None, via: str = "", printer: str | None = None,
                       opts: dict | None = None, history: bool = False) -> dict | None:
        """Eigenes Label: bis zu drei freie Zeilen, optional QR-Code mit eigenem Inhalt.
        Mit cable={"text", "diameter", "kind"} wird ein Kabellabel gedruckt."""
        lg = msgs.lang_of(self.hass, self.setting("language"))
        if cable:
            text = str(cable.get("text") or "").strip()
            # ohne Text geht es, wenn QR-Code oder Bild aufs Label kommen
            if not text and not str(cable.get("qr") or "").strip() and not (opts or {}).get("image"):
                return None
            cable = {"text": text,
                     "diameter": max(1.0, min(60.0, float(cable.get("diameter") or 6))),
                     "kind": "wrap" if cable.get("kind") == "wrap" else "flag",
                     "qr": str(cable.get("qr") or "").strip()[:500] or None}
            lines, qr, name = [r.strip() for r in text.split("\n") if r.strip()] or [text], None, msgs.t(lg, "cable")
        else:
            lines = [l.strip() for l in (lines or []) if l and l.strip()][:MAX_LINES]
            qr = (qr or "").strip() or None
            if not lines and not qr and not (opts or {}).get("image"):
                return None
            name = msgs.t(lg, "custom")
        if history and not cable:
            # Verlauf von „Eigenes Label“: nur was auf dieser Seite entstanden ist, und zwar sofort beim Druckauftrag –
            # auch wenn der Druck danach scheitert. Aussehen mit den Einstellungen von jetzt festhalten.
            self._remember_custom({"lines": lines, "url": qr,
                                   "opts": clean_job_opts({**self.print_settings(), **clean_job_opts(opts)})})
        return self._push({"name": name, "lines": lines, "url": qr, "cable": cable, "custom": not cable,
                           "copies": self._copies(copies), "opts": clean_job_opts(opts)}, printer, via)

    def enqueue_custom_strip(self, labels: list[dict], opts: dict | None = None, copies: int | None = None,
                             via: str = "", printer: str | None = None) -> dict | None:
        """Mehrere eigene Labels (Zeilen + QR) als ein Streifen in einem Durchgang."""
        items = []
        for lab in labels or []:
            lines = [str(l).strip() for l in (lab.get("lines") or []) if l and str(l).strip()][:MAX_LINES]
            qr = str(lab.get("qr") or "").strip()[:500] or None
            if lines or qr:
                items.append({"name": lines[0] if lines else "QR", "lines": lines, "url": qr})
        if not items:
            return None
        if len(items) == 1:
            return self.enqueue_custom(items[0]["lines"], items[0]["url"], copies=copies, via=via,
                                       printer=printer, opts=opts)
        lg = msgs.lang_of(self.hass, self.setting("language"))
        return self._push({"name": msgs.t(lg, "strip", n=len(items)), "lines": [it["name"] for it in items],
                           "url": None, "items": items, "copies": self._copies(copies),
                           "opts": clean_job_opts(opts)}, printer, via)

    def enqueue_strip(self, device_ids: list[str], fields: list[str] | None = None, opts: dict | None = None,
                      copies: int | None = None, via: str = "", printer: str | None = None,
                      texts: dict | None = None) -> dict | None:
        """Mehrere Geraete als ein Streifen in einem Druckdurchgang (spart den Vorlauf je Label)."""
        fields = fields or self.opts.get(CONF_FIELDS) or DEFAULTS[CONF_FIELDS]
        xtexts = {k: v for k, v in (texts or {}).items() if k in EXTRA_FIELDS}
        items = []
        for did in dict.fromkeys(device_ids):
            # Bei mehreren Geraeten gelten nur die freien Zusatzzeilen fuer alle
            res = self.lines_for(did, fields, xtexts)
            if res is None:
                continue
            name, lines, url = res
            if not lines and not url:
                continue
            items.append({"device_id": did, "name": name, "lines": lines, "url": url})
            if did in self.pending:
                self.pending.discard(did)
                self.hass.async_create_task(self._clear(did))
        if not items:
            return None
        if len(items) == 1:
            it = items[0]
            return self._push({"device_id": it["device_id"], "name": it["name"], "lines": it["lines"],
                               "url": it["url"], "copies": self._copies(copies),
                               "opts": clean_job_opts(opts), "fields": list(fields), "texts": xtexts}, printer, via)
        lg = msgs.lang_of(self.hass, self.setting("language"))
        return self._push({
            "name": msgs.t(lg, "strip", n=len(items)), "lines": [it["name"] for it in items],
            "items": items, "copies": self._copies(copies), "opts": clean_job_opts(opts),
            "fields": list(fields), "texts": xtexts,
        }, printer, via)

    def delete_job(self, job_id: int) -> bool:
        for j in self.queue:
            if j["id"] == job_id and j["status"] != "druckt":
                self.queue.remove(j)
                self.notify()
                self.hass.async_create_task(self._save())
                return True
        return False

    def reprint_job(self, job_id: int, via: str | None = None) -> dict | None:
        """Einen erledigten Auftrag mit gleichem Inhalt erneut drucken."""
        old = next((j for j in self.queue if j["id"] == job_id), None)
        if old is None:
            return
        self._job_no += 1
        job = {**old, "id": self._job_no, "status": "wartet", "error": "",
               "created": time.time(), "tries": 0}
        p = self.printer(job.get("printer")) or self.printer()
        if p and p["kind"] == "browser":
            job["via"] = "browser"
        elif via is not None:
            job["via"] = via
        job["printer"] = p["id"] if p else ""
        job.pop("done", None)
        self.queue.append(job)
        self._wake.set()
        self.notify()
        self.hass.async_create_task(self._save())
        return job

    def clear_jobs(self) -> None:
        """Offene Auftraege loeschen (ausser dem, der gerade druckt)."""
        self.queue = [j for j in self.queue if j["status"] in ("druckt", "fertig")]
        self.notify()
        self.hass.async_create_task(self._save())

    def retry_job(self, job_id: int) -> None:
        for j in self.queue:
            if j["id"] == job_id and j["status"] == "Fehler" and not j.get("via"):
                j["status"] = "wartet"
                j["error"] = ""
        self._wake.set()
        self.notify()

    async def _worker(self) -> None:
        while True:
            self._expire_browser_jobs()
            job = next((j for j in self.queue if j["status"] == "wartet" and not j.get("via")), None)
            if job is None:
                self._wake.clear()
                try:
                    await asyncio.wait_for(self._wake.wait(), RETRY_SECONDS)
                except asyncio.TimeoutError:
                    # Keine automatische Wiederholung: fehlgeschlagene Auftraege bleiben
                    # stehen und werden nur per Hand erneut gedruckt (Hinweis statt Druck).
                    pass
                continue
            job["status"] = "druckt"
            job["tries"] += 1
            self.notify()
            prn = self.printer(job.get("printer")) or self.printer()
            if prn is None:
                job["status"] = "Fehler"
                job["error"] = "kein Drucker eingerichtet"
                self.notify()
                continue
            job["printer"] = prn["id"]
            try:
                async with self._lock:
                    if job.get("items"):
                        await self.hass.async_add_executor_job(
                            print_strip, prn["mac"], prn["adapter"], job["items"],
                            self.settings_for(job, prn), job.get("copies", 1))
                    for _ in range(0 if job.get("items") else job.get("copies", 1)):
                        await self.hass.async_add_executor_job(
                            print_label,
                            prn["mac"],
                            prn["adapter"],
                            job["lines"],
                            job["url"],
                            self.settings_for(job, prn),
                            job.get("cable"),
                        )
            except (PrinterError, OSError) as err:
                job["status"] = "Fehler"
                job["error"] = str(err)
                self.mqtt_job(job)
                self.set_state(prn["id"], {**self.state(prn["id"]), "ok": False, "text": str(err), "at": time.time()})
                _LOGGER.warning("Druckauftrag %s: %s", job["id"], err)
                self.notify()
                if any(t in str(err) for t in printer.TAPE_ERRORS):
                    await self._tape_alert(str(err))
                elif "nicht erreichbar" in str(err):
                    self._unreach_alert(job["id"])
                continue
            except Exception as err:  # noqa: BLE001
                job["status"] = "Fehler"
                job["error"] = f"Unerwarteter Fehler: {err}"
                _LOGGER.exception("Druckauftrag %s", job["id"])
                self.notify()
                continue
            await self._job_done(job)

    async def _job_done(self, job: dict) -> None:
        """Auftrag als gedruckt abschliessen (Drucker in Home Assistant oder am Browser)."""
        job["status"] = "fertig"
        self.mqtt_job(job)
        job["done"] = time.time()
        self.notify()
        self.set_state(job.get("printer"), {**self.state(job.get("printer")), "ok": True, "text": "zuletzt erfolgreich gedruckt", "at": time.time()})
        # Aussehen zum Zeitpunkt des Drucks festhalten: Vorschau und „Erneut drucken“ unter Gedruckt bleiben so,
        # wie das Label herauskam – auch wenn sich danach die Einstellungen aendern
        snap = {**job, "opts": clean_job_opts({**self.print_settings(), **(job.get("opts") or {})})}
        for did in [job["device_id"]] if job.get("device_id") else [it["device_id"] for it in job.get("items") or [] if it.get("device_id")]:
            meta = self.devices.setdefault(did, {"added": time.time(), "printed": False, "hidden": False})
            meta["printed"] = True
            meta["printed_at"] = time.time()
            if job.get("fields"):
                # Optionen dieses Drucks merken: „Erneut drucken“ belegt den Dialog damit vor
                meta["last"] = {"fields": job["fields"], "texts": job.get("texts") or {}, "opts": snap["opts"],
                                "copies": job.get("copies") or 1, "printer": job.get("printer") or "", "at": time.time()}
            # Nachfrage zu diesem Geraet erledigt: Meldung in Home Assistant und auf dem Handy entfernen
            self.pending.discard(did)
            await self._clear(did)
        if job.get("custom") or job.get("cable"):
            self._remember_label(snap)
        # nur die letzten 100 fertigen behalten
        done = [j for j in self.queue if j["status"] == "fertig"]
        for old in done[:-100]:
            self.queue.remove(old)
        await self._save()

    def _remember_custom(self, job: dict) -> None:
        """Eigenes Label in den Verlauf: gleiches Label rueckt nach oben statt doppelt zu stehen."""
        key = (list(job.get("lines") or []), job.get("url") or "", job.get("opts") or {})
        for it in list(self.custom):
            if (it["lines"], it["qr"], it.get("opts") or {}) == key:
                self.custom.remove(it)
        cid = max([it["id"] for it in self.custom], default=0) + 1
        self.custom.insert(0, {"id": cid, "lines": key[0], "qr": key[1], "opts": key[2], "at": time.time()})

    def _remember_label(self, job: dict, at: float | None = None) -> None:
        """Gedrucktes eigenes Label oder Kabellabel merken: gleiches Label rueckt nach oben statt doppelt zu stehen."""
        if job.get("feed"):
            return
        kind = "cable" if job.get("cable") else "custom"
        key = (kind, list(job.get("lines") or []), job.get("url") or "", job.get("cable") or {}, job.get("opts") or {})
        for it in list(self.labels):
            if (it["kind"], it["lines"], it.get("qr") or "", it.get("cable") or {}, it.get("opts") or {}) == key:
                self.labels.remove(it)
        lid = max([it["id"] for it in self.labels], default=0) + 1
        self.labels.insert(0, {"id": lid, "kind": kind, "lines": key[1], "qr": key[2], "cable": key[3] or None,
                               "opts": key[4], "at": at or time.time()})
        self.labels.sort(key=lambda it: it.get("at") or 0, reverse=True)
        del self.labels[300:]

    async def label_delete(self, lid: int) -> None:
        self.labels = [it for it in self.labels if it["id"] != lid]
        await self._save()
        self.notify()

    def label_print(self, lid: int, via: str = "", printer: str | None = None) -> dict | None:
        it = next((x for x in self.labels if x["id"] == lid), None)
        if it is None:
            return None
        if it["kind"] == "cable":
            return self.enqueue_custom([], None, it.get("cable") or {}, via=via, printer=printer, opts=it.get("opts"))
        return self.enqueue_custom(it["lines"], it.get("qr") or None, via=via, printer=printer, opts=it.get("opts"))

    # ---------- Bilder und Icons ----------
    def image_exists(self, iid: str) -> bool:
        return any(it["id"] == iid for it in self.images)

    async def image_add(self, name: str, data_b64: str, kind: str = "upload") -> dict:
        """Bild speichern: verkleinert auf hoechstens 1024 Punkte Kantenlaenge, Seitenverhaeltnis bleibt."""
        import base64
        import io
        import secrets
        from PIL import Image

        raw = base64.b64decode(data_b64.split(",", 1)[-1], validate=False)
        if len(raw) > 8 * 1024 * 1024:
            raise ValueError("Bild zu gross (hoechstens 8 MB)")

        def work(iid):
            im = Image.open(io.BytesIO(raw))
            im.load()
            if im.width * im.height > 50_000_000:
                raise ValueError("Bild hat zu viele Bildpunkte")
            im = im.convert("RGBA")
            im.thumbnail((1024, 1024), Image.LANCZOS, reducing_gap=3.0)
            printer.IMAGE_DIR.mkdir(parents=True, exist_ok=True)
            im.save(printer.IMAGE_DIR / f"{iid}.png")
            return im.size

        iid = secrets.token_hex(5)
        w, h = await self.hass.async_add_executor_job(work, iid)
        item = {"id": iid, "name": (name or "Bild")[:60], "kind": kind if kind in ("upload", "icon") else "upload",
                "w": w, "h": h, "added": time.time()}
        self.images.insert(0, item)
        await self._save()
        self.notify()
        return item

    async def image_delete(self, iid: str) -> None:
        self.images = [it for it in self.images if it["id"] != iid]

        def rm():
            try:
                (printer.IMAGE_DIR / f"{iid}.png").unlink()
            except (OSError, TypeError):
                pass

        await self.hass.async_add_executor_job(rm)
        if self.setting("image") == iid:
            await self.set_option("image", "")
        await self._save()
        self.notify()

    async def image_list(self) -> list[dict]:
        """Bibliothek mit kleinen Vorschaubildern."""
        import base64
        import io

        def thumbs():
            out = []
            for it in self.images:
                im = printer.load_image(it["id"])
                if im is None:
                    continue
                im.thumbnail((96, 96))
                buf = io.BytesIO()
                im.save(buf, "PNG")
                out.append({**it, "thumb": base64.b64encode(buf.getvalue()).decode()})
            return out

        return await self.hass.async_add_executor_job(thumbs)

    async def custom_delete(self, cid: int) -> None:
        self.custom = [it for it in self.custom if it["id"] != cid]
        await self._save()
        self.notify()

    def custom_print(self, cid: int, via: str = "", printer: str | None = None) -> dict | None:
        it = next((x for x in self.custom if x["id"] == cid), None)
        if it is None:
            return None
        return self.enqueue_custom(it["lines"], it["qr"], via=via, printer=printer, opts=it.get("opts"), history=True)

    # ---------- Drucker am Browser (USB) ----------
    async def browser_start(self, job_id: int, status: bytes) -> dict:
        """Browser meldet den Druckerstatus; liefert die Druckdaten fuer den Auftrag."""
        job = next((j for j in self.queue if j["id"] == job_id and j.get("via") == "browser"), None)
        if job is None or job["status"] not in ("wartet", "druckt"):
            raise JobTaken("Auftrag nicht mehr vorhanden")
        check_status(status)
        settings = self.settings_for(job)
        if job.get("items"):
            data, pages = await self.hass.async_add_executor_job(
                build_strip, status[10], job["items"], settings, job.get("copies", 1))
            copies = 1
        else:
            data = await self.hass.async_add_executor_job(
                build_job, status[10], job["lines"], job["url"], settings, job.get("cable"))
            pages, copies = 1, job.get("copies", 1)
        job["status"] = "druckt"
        job["tries"] += 1
        job["started"] = time.time()
        self.notify()
        return {"init": INIT, "data": data, "copies": copies, "pages": pages}

    def browser_claim(self, job_id: int) -> bool:
        """Ein Browser uebernimmt den Auftrag; nur einer bekommt ihn."""
        job = next((j for j in self.queue if j["id"] == job_id and j.get("via") == "browser"), None)
        if job is None or job["status"] != "wartet":
            return False
        job["status"] = "druckt"
        job["started"] = time.time()
        self.notify()
        return True

    async def browser_finish(self, job_id: int, ok: bool, error: str = "",
                             status: bytes | None = None, unreachable: bool = False) -> None:
        job = next((j for j in self.queue if j["id"] == job_id and j.get("via") == "browser"), None)
        if job is None:
            return
        if ok:
            await self._job_done(job)
            return
        if status:
            try:
                check_status(status)
            except PrinterError as err:
                error = str(err)
        job["status"] = "Fehler"
        job["error"] = error or "Druckfehler"
        self.set_state(job.get("printer"), {**self.state(job.get("printer")), "ok": False, "text": job["error"], "at": time.time()})
        self.notify()
        await self._save()
        if any(t in job["error"] for t in printer.TAPE_ERRORS):
            await self._tape_alert(job["error"])
        elif unreachable:
            self._unreach_alert(job["id"], browser=True)

    def _expire_browser_jobs(self) -> None:
        """Browser-Auftraege, um die sich kein Browser kuemmert, als nicht gedruckt melden."""
        now = time.time()
        for j in self.queue:
            if j.get("via") != "browser" or j["status"] not in ("wartet", "druckt"):
                continue
            ref = j.get("started") or j.get("created") or now
            limit = 300 if j["status"] == "druckt" else 120
            if now - ref > limit:
                j["status"] = "Fehler"
                j["error"] = "Drucker am Browser nicht erreichbar"
                self.notify()
                self._unreach_alert(j["id"], browser=True)

    def _unreach_alert(self, job_id, browser: bool = False) -> None:
        """Hinweis: Drucker nicht erreichbar, Auftrag nicht gedruckt (keine Wiederholung)."""
        lg = msgs.lang_of(self.hass, self.setting("language"))
        txt = {
            "de": ("P-Toucher: Drucker nicht erreichbar", "Auftrag {n} wurde nicht gedruckt. Drucker einschalten und in der Warteschlange erneut drucken."),
            "en": ("P-Toucher: printer not reachable", "Job {n} was not printed. Switch the printer on and print it again from the queue."),
            "fr": ("P-Toucher : imprimante injoignable", "La tâche {n} n'a pas été imprimée. Allumez l'imprimante et relancez-la depuis la file d'attente."),
            "es": ("P-Toucher: impresora no disponible", "El trabajo {n} no se imprimió. Enciende la impresora y vuelve a imprimirlo desde la cola."),
            "it": ("P-Toucher: stampante non raggiungibile", "Il lavoro {n} non è stato stampato. Accendi la stampante e ristampalo dalla coda."),
        }.get(lg) or ("P-Toucher: Drucker nicht erreichbar", "Auftrag {n} wurde nicht gedruckt.")
        if browser:
            txt = {
                "de": ("P-Toucher: Drucker am Browser nicht erreichbar", "Auftrag {n} wurde nicht gedruckt. Der Drucker am USB-Kabel dieses Browsers antwortet nicht oder die P-Toucher-Seite wurde geschlossen. Drucker einstecken und einschalten, die Seite öffnen und den Auftrag erneut drucken."),
                "en": ("P-Toucher: browser printer not reachable", "Job {n} was not printed. The printer on this browser's USB cable does not answer, or the P-Toucher page was closed. Plug in and switch on the printer, open the page and print the job again."),
                "fr": ("P-Toucher : imprimante du navigateur injoignable", "La tâche {n} n'a pas été imprimée. L'imprimante branchée en USB sur ce navigateur ne répond pas, ou la page P-Toucher a été fermée. Branchez et allumez l'imprimante, ouvrez la page et relancez la tâche."),
                "es": ("P-Toucher: impresora del navegador no disponible", "El trabajo {n} no se imprimió. La impresora conectada por USB a este navegador no responde o se cerró la página de P-Toucher. Conecta y enciende la impresora, abre la página y vuelve a imprimir el trabajo."),
                "it": ("P-Toucher: stampante del browser non raggiungibile", "Il lavoro {n} non è stato stampato. La stampante collegata via USB a questo browser non risponde oppure la pagina P-Toucher è stata chiusa. Collega e accendi la stampante, apri la pagina e ristampa il lavoro."),
            }.get(lg) or txt
        pn.async_create(self.hass, txt[1].format(n=job_id) + "\n\n" + msgs.t(lg, "link", url=PANEL_URL),
                        title=txt[0], notification_id="ptouch_unreach")

    async def _tape_alert(self, err: str) -> None:
        """Warnung: Band leer, Kassette fehlt oder falsch eingelegt."""
        lg = msgs.lang_of(self.hass, self.setting("language"))
        title, text = msgs.t(lg, "tape_t"), msgs.t(lg, "tape", err=err)
        for target in self.targets:
            try:
                await self.hass.services.async_call(
                    "notify", target,
                    {"title": title, "message": text,
                     "data": {"tag": "ptouch_tape", "url": f"/{PANEL_URL}", "clickAction": f"/{PANEL_URL}"}},
                    blocking=False)
            except Exception as e:  # noqa: BLE001
                _LOGGER.warning("Benachrichtigung an %s fehlgeschlagen: %s", target, e)
        pn.async_create(self.hass, text + "\n\n" + msgs.t(lg, "link", url=PANEL_URL),
                        title=title, notification_id="ptouch_tape")

    async def check_printer(self) -> dict:
        """Alle Drucker am Home-Assistant-Server pruefen; die am Browser prueft der Browser."""
        for p in self.printers():
            await self._check_one(p)
        self.notify()
        return self.printer_state

    async def _check_one(self, p: dict) -> None:
        if p["kind"] == "browser":
            if p["id"] in self.states:
                return  # Ergebnis der letzten Pruefung im Browser behalten
            self.set_state(p["id"], {**self.state(p["id"]), "ok": None, "at": time.time(),
                                     "text": "Drucker am Webbrowser – noch nicht geprüft"})
            return
        if any(j["status"] == "druckt" and j.get("printer") == p["id"] for j in self.queue):
            return
        try:
            async with self._lock:
                st = await self.hass.async_add_executor_job(query_status, p["mac"], p["adapter"])
        except (PrinterError, OSError) as err:
            self.set_state(p["id"], {"ok": False, "text": str(err), "at": time.time()})
        else:
            txt = f'erreichbar, {st["width_mm"]} mm Band, Modellcode {st["model_code"]:#04x}'
            if st["errors"]:
                txt += " – " + ", ".join(st["errors"])
            self.set_state(p["id"], {"ok": not st["errors"], "text": txt, "at": time.time(), "width_mm": st["width_mm"]})
            if not st["errors"]:
                self._wake.set()

    async def print_device(self, device_id: str) -> str | None:
        return None if self.enqueue(device_id) else "Geraet nicht gefunden"

    async def print_last(self) -> None:
        if not self.last_device:
            pn.async_create(self.hass, msgs.t(msgs.lang_of(self.hass, self.setting("language")), "none"), title="P-Toucher")
            return
        self.enqueue(self.last_device)

    # ---------- Listen fuer die Seite ----------
    def _row(self, dev, meta: dict | None) -> dict:
        area_name = ""
        if dev.area_id:
            a = ar.async_get(self.hass).async_get_area(dev.area_id)
            area_name = a.name if a else ""
        return {
            "device_id": dev.id,
            "name": str(dev.name or ""),
            "name_by_user": str(dev.name_by_user or ""),
            "default_name": not dev.name_by_user and bool(DEFAULT_NAME_RE.match(str(dev.name or ""))),
            "area_id": dev.area_id or "",
            "area_name": area_name,
            "manufacturer": str(dev.manufacturer or ""),
            "model": str(dev.model or ""),
            "integration": self._integration(dev),
            "app": self._app(dev),
            "entity_id": self.entity_id_of(dev.id),
            "entities": self.entity_ids_of(dev.id),
            "added": (meta or {}).get("added", 0),
            "printed": (meta or {}).get("printed", False),
            "printed_at": (meta or {}).get("printed_at", 0),
            "hidden": (meta or {}).get("hidden", False),
            "tracked": meta is not None,
            "last": (meta or {}).get("last"),
        }

    def list_devices(self, group: str) -> list[dict]:
        """group: new (offen), printed (gedruckt), hidden (ausgeblendet)."""
        reg = dr.async_get(self.hass)
        out = []
        for did, meta in self.devices.items():
            dev = reg.async_get(did)
            if dev is None:
                continue
            hidden, printed = bool(meta.get("hidden")), bool(meta.get("printed"))
            g = "hidden" if hidden else ("printed" if printed else "new")
            if g != group:
                continue
            out.append(self._row(dev, meta))
        out.sort(key=lambda d: d["added"], reverse=True)
        return out

    def search(self, query: str, scope: list[str] | None = None) -> list[dict]:
        """Suche in Geraetename, Entitaeten, Bereich, Hersteller/Modell (scope waehlt aus, leer = alles)."""
        scope = set(scope or ("device", "entity", "area", "maker"))
        q = query.strip().lower()
        if not q:
            return []
        areas = {a.id: a.name.lower() for a in ar.async_get(self.hass).async_list_areas()}
        # Entitaeten je Geraet (ID und Name), damit auch danach gesucht werden kann
        ents: dict[str, list[str]] = {}
        for e in er.async_get(self.hass).entities.values():
            if e.device_id:
                ents.setdefault(e.device_id, []).extend([e.entity_id, e.name or "", e.original_name or ""])
        out = []
        for dev in _all_devices(dr.async_get(self.hass)):
            # Anders als bei „Neue Geräte“ zählen hier auch die eigenen Geräte (Drucker):
            # wer gezielt sucht, will auch für sie ein Label drucken können.
            if dev.entry_type == dr.DeviceEntryType.SERVICE:
                continue
            parts = []
            if "device" in scope:
                parts += [dev.name or "", dev.name_by_user or ""]
            if "area" in scope:
                parts.append(areas.get(dev.area_id or "", ""))
            if "maker" in scope:
                parts += [dev.manufacturer or "", dev.model or ""]
            if "entity" in scope:
                parts += ents.get(dev.id, [])
            # Integration und App (in der Oberfläche standardmäßig angehakt)
            if "integration" in scope:
                parts += [self._integration(dev), self._app(dev)]
            hay = " ".join(str(x) for x in parts if x).lower()   # Namen sind nicht immer Text
            if q in hay:
                out.append(self._row(dev, self.devices.get(dev.id)))
            if len(out) >= 300:
                break
        out.sort(key=lambda d: (d["area_name"], d["name_by_user"] or d["name"]))
        return out

    async def _cleanup(self, _now=None) -> None:
        """Listen automatisch aufraeumen (Zeiten in den Einstellungen, 0 = nie)."""
        now = time.time()
        def num(k):
            try:
                return max(0.0, float(self.setting(k) or 0))
            except (TypeError, ValueError):
                return 0.0
        new_s, hid_s = num("keep_new_h") * 3600, num("keep_hidden_d") * 86400
        prn_s, que_s = num("keep_printed_d") * 86400, num("keep_queue_d") * 86400
        changed = False
        for did, m in list(self.devices.items()):
            if m.get("hidden"):
                if hid_s and now - float(m.get("hidden_at") or m.get("added") or now) > hid_s:
                    del self.devices[did]; changed = True
            elif m.get("printed"):
                if prn_s and now - float(m.get("printed_at") or m.get("added") or now) > prn_s:
                    del self.devices[did]; changed = True
            elif new_s and now - float(m.get("added") or now) > new_s:
                m["hidden"], m["hidden_at"] = True, now
                self.pending.discard(did)
                changed = True
        if prn_s:
            # eigene Labels und Kabellabel unter "Gedruckt" (der Verlauf beim eigenen Label bleibt)
            lab = [it for it in self.labels if now - float(it.get("at") or now) <= prn_s]
            if len(lab) != len(self.labels):
                self.labels = lab; changed = True
        if que_s:
            keep = [j for j in self.queue
                    if j["status"] in ("fertig", "druckt") or now - float(j.get("created") or now) <= que_s]
            if len(keep) != len(self.queue):
                self.queue = keep; changed = True
        if changed:
            await self._save()
            self.notify()

    async def forget(self, device_ids: list[str]) -> int:
        """Geraete aus den P-Toucher-Listen loeschen (das Geraet in Home Assistant bleibt)."""
        n = 0
        for did in device_ids:
            if self.devices.pop(did, None) is not None:
                n += 1
            if did in self.pending:
                self.pending.discard(did)
                await self._clear(did)
        if n:
            await self._save()
            self.notify()
        return n

    async def set_hidden(self, device_id: str, hidden: bool) -> None:
        if device_id not in self.devices:
            self.devices[device_id] = {"added": time.time(), "printed": False, "hidden": hidden}
        self.devices[device_id]["hidden"] = hidden
        self.devices[device_id]["hidden_at"] = time.time() if hidden else 0
        await self._save()

    def snapshot(self) -> dict:
        return {
            "new": self.list_devices("new"),
            "printed": self.list_devices("printed"),
            "hidden": self.list_devices("hidden"),
            "queue": [{k: v for k, v in j.items() if k != "url"}
                      | {"qr": bool(j["url"]), "qr_text": "" if j["device_id"] else (j["url"] or "")}
                      for j in self.queue
                      # fertige Auftraege nur kurz mitschicken (fuer die Meldung „wurde gedruckt“), sonst nur offene
                      if j.get("status") != "fertig" or time.time() - float(j.get("done") or 0) < 300],
            "printer": {**self.printer_state, "name": (self.printer() or {}).get("name") or "P-Touch"},
            "printers": [{**p, **self.state(p["id"]), "id": p["id"], "name": p["name"], "caps": caps_for(p["name"]),
                          "power": p["kind"] != "browser" and power_supported(p["name"]),
                          **self.tape_info(p["id"])}
                         for p in self.printers()],
            "default_printer": (self.printer() or {}).get("id", ""),
            "default_fields": self.opts.get(CONF_FIELDS) or DEFAULTS[CONF_FIELDS],
            "language": self.setting("language") or "auto",
            "browser_printer": any(p["kind"] == "browser" for p in self.printers()),
            "field_order": self.field_order(),
            "custom": self.custom,
            "labels": self.labels,
        }


# ---------- Websocket ----------
def _need(hass, connection, msg):
    mgr = _manager(hass)
    if mgr is None:
        connection.send_error(msg["id"], "not_loaded", "Integration nicht geladen")
    return mgr


@websocket_api.websocket_command({vol.Required("type"): "ptoucher/data"})
@websocket_api.require_admin
@callback
def ws_data(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        connection.send_result(msg["id"], mgr.snapshot())


@websocket_api.websocket_command({vol.Required("type"): "ptoucher/search", vol.Required("query"): str,
                                  vol.Optional("scope"): [vol.In(["device", "entity", "area", "maker", "integration"])]})
@websocket_api.require_admin
@callback
def ws_search(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        connection.send_result(msg["id"], mgr.search(msg["query"], msg.get("scope")))


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/print",
    vol.Required("device_id"): str,
    vol.Optional("fields"): [str],
    vol.Optional("texts"): {str: str},
    vol.Optional("opts"): dict,
    vol.Optional("copies"): vol.All(vol.Coerce(int), vol.Range(min=1, max=10)),
    vol.Optional("via", default=""): vol.In(["", "browser"]),
    vol.Optional("printer", default=""): str,
})
@websocket_api.require_admin
@callback
def ws_print(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        job = mgr.enqueue(msg["device_id"], msg.get("fields"), msg.get("texts"),
                          msg.get("opts"), msg.get("copies"), msg["via"], msg["printer"] or None)
        if job:
            connection.send_result(msg["id"], {"job": job["id"], "via": job.get("via", "")})
        else:
            connection.send_error(msg["id"], "nothing", "Nichts zu drucken")


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/print_strip",
    vol.Optional("device_ids", default=[]): [str],
    vol.Optional("labels"): [dict],
    vol.Optional("fields"): [str],
    vol.Optional("texts"): {str: str},
    vol.Optional("opts"): dict,
    vol.Optional("copies"): vol.All(vol.Coerce(int), vol.Range(min=1, max=10)),
    vol.Optional("via", default=""): vol.In(["", "browser"]),
    vol.Optional("printer", default=""): str,
})
@websocket_api.require_admin
@callback
def ws_print_strip(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        if msg.get("labels"):
            job = mgr.enqueue_custom_strip(msg["labels"], msg.get("opts"), msg.get("copies"),
                                           msg["via"], msg["printer"] or None)
        else:
            job = mgr.enqueue_strip(msg["device_ids"], msg.get("fields"), msg.get("opts"),
                                    msg.get("copies"), msg["via"], msg["printer"] or None, msg.get("texts"))
        if job:
            connection.send_result(msg["id"], {"job": job["id"], "via": job.get("via", "")})
        else:
            connection.send_error(msg["id"], "nothing", "Nichts zu drucken")


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/font_add",
    vol.Required("name"): str,
    vol.Required("data"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_font_add(hass, connection, msg):
    """Eigene Schrift (TTF/OTF) hochladen."""
    import base64
    import re
    if mgr := _need(hass, connection, msg):
        name = Path(msg["name"]).name
        stem, ext = Path(name).stem, Path(name).suffix.lower()
        stem = re.sub(r"[^A-Za-z0-9 _.-]", "", stem).strip()[:60] or "Schrift"
        if ext not in (".ttf", ".otf"):
            connection.send_error(msg["id"], "bad_type", "Nur TTF- oder OTF-Dateien")
            return
        try:
            data = base64.b64decode(msg["data"], validate=True)
        except ValueError:
            connection.send_error(msg["id"], "bad_data", "Datei unlesbar")
            return
        if len(data) > 2_500_000:
            connection.send_error(msg["id"], "too_big", "Datei zu groß (höchstens 2,5 MB)")
            return

        def _write() -> str | None:
            from io import BytesIO
            from PIL import ImageFont
            try:
                ImageFont.truetype(BytesIO(data), 20)
            except OSError:
                return None
            printer.USER_FONT_DIR.mkdir(parents=True, exist_ok=True)
            target = printer.USER_FONT_DIR / f"{stem}{ext}"
            target.write_bytes(data)
            return target.name

        fname = await hass.async_add_executor_job(_write)
        if fname is None:
            connection.send_error(msg["id"], "bad_font", "Das ist keine gültige Schriftdatei")
            return
        mgr.notify()
        await refresh_user_fonts(hass, mgr)
        connection.send_result(msg["id"], {"id": USER_FONT_PREFIX + fname, "fonts": font_list(mgr)})


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/font_remove",
    vol.Required("font"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_font_remove(hass, connection, msg):
    """Schrift aus der Liste nehmen: eigene wird geloescht, mitgelieferte ausgeblendet."""
    if mgr := _need(hass, connection, msg):
        fid = msg["font"]
        if fid == DEFAULT_FONT:
            connection.send_error(msg["id"], "keep", "Die Standardschrift bleibt immer")
            return
        if fid.startswith(USER_FONT_PREFIX) and printer.USER_FONT_DIR is not None:
            path = printer.USER_FONT_DIR / Path(fid[len(USER_FONT_PREFIX):]).name
            await hass.async_add_executor_job(lambda: path.unlink(missing_ok=True))
        elif fid in FONTS:
            hidden = list(dict.fromkeys([*(mgr.setting("fonts_hidden") or []), fid]))
            await mgr.set_option("fonts_hidden", hidden)
        if mgr.setting("font") == fid:
            await mgr.set_option("font", DEFAULT_FONT)
        mgr.notify()
        await refresh_user_fonts(hass, mgr)
        connection.send_result(msg["id"], {"fonts": font_list(mgr)})


@websocket_api.websocket_command({vol.Required("type"): "ptoucher/images"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_images(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        connection.send_result(msg["id"], {"images": await mgr.image_list()})


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/image_add",
    vol.Required("data"): str,
    vol.Optional("name", default=""): str,
    vol.Optional("kind", default="upload"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_image_add(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        try:
            item = await mgr.image_add(msg["name"], msg["data"], msg["kind"])
        except Exception as err:  # noqa: BLE001
            connection.send_error(msg["id"], "invalid", f"Bild nicht lesbar: {err}")
            return
        connection.send_result(msg["id"], item)


@websocket_api.websocket_command({vol.Required("type"): "ptoucher/image_delete", vol.Required("image_id"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_image_delete(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        await mgr.image_delete(msg["image_id"])
        connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command({vol.Required("type"): "ptoucher/settings_reset"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_settings_reset(hass, connection, msg):
    """Alle Einstellungen auf Werkszustand; die Drucker und der Standarddrucker bleiben."""
    if mgr := _need(hass, connection, msg):
        keep = ("default_printer",)
        opts = {k: v for k, v in mgr.entry.options.items() if k not in SETTING_KEYS or k in keep}
        for k in SETTING_KEYS:
            if k not in keep and k in DEFAULTS:
                opts[k] = DEFAULTS[k]
        mgr.opts = {k: v for k, v in mgr.opts.items() if k not in SETTING_KEYS or k in keep}
        mgr.opts.update({k: v for k, v in opts.items() if k in SETTING_KEYS})
        hass.config_entries.async_update_entry(mgr.entry, options=opts)
        await mgr.mqtt_update()
        frontend.async_remove_panel(hass, PANEL_URL, warn_if_unknown=False)
        await _setup_panel(hass, bool(mgr.setting(CONF_SHOW_SIDEBAR)))
        mgr.notify()
        connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command({vol.Required("type"): "ptoucher/font_restore"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_font_restore(hass, connection, msg):
    """Entfernte mitgelieferte Schriften wieder in die Liste holen."""
    if mgr := _need(hass, connection, msg):
        await mgr.set_option("fonts_hidden", [])
        await refresh_user_fonts(hass, mgr)
        connection.send_result(msg["id"], {"fonts": font_list(mgr)})


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/print_custom",
    vol.Optional("copies"): vol.All(int, vol.Range(min=1, max=20)),
    vol.Optional("lines", default=[]): [str],
    vol.Optional("qr", default=""): str,
    vol.Optional("cable"): dict,
    vol.Optional("opts"): dict,
    vol.Optional("via", default=""): vol.In(["", "browser"]),
    vol.Optional("printer", default=""): str,
    vol.Optional("history", default=False): bool,
})
@websocket_api.require_admin
@callback
def ws_print_custom(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        job = mgr.enqueue_custom(msg["lines"], msg["qr"], msg.get("cable"), copies=msg.get("copies"), via=msg["via"],
                                 printer=msg["printer"] or None, opts=msg.get("opts"), history=msg["history"])
        if job:
            connection.send_result(msg["id"], {"job": job["id"], "via": job.get("via", "")})
        else:
            connection.send_error(msg["id"], "nothing", "Nichts zu drucken")


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/label_hist",
    vol.Required("action"): vol.In(["print", "delete"]),
    vol.Required("label_id"): int,
    vol.Optional("via", default=""): vol.In(["", "browser"]),
    vol.Optional("printer", default=""): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_label_hist(hass, connection, msg):
    """Gedruckte eigene Labels und Kabellabel: erneut drucken oder aus der Liste loeschen."""
    if mgr := _need(hass, connection, msg):
        if msg["action"] == "delete":
            await mgr.label_delete(msg["label_id"])
            connection.send_result(msg["id"], {"ok": True})
            return
        job = mgr.label_print(msg["label_id"], msg["via"], msg["printer"] or None)
        if job:
            connection.send_result(msg["id"], {"job": job["id"], "via": job.get("via", "")})
        else:
            connection.send_error(msg["id"], "not_found", "Label nicht gefunden")


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/feed_cut",
    vol.Optional("via", default=""): vol.In(["", "browser"]),
    vol.Optional("printer", default=""): str,
})
@websocket_api.require_admin
@callback
def ws_feed_cut(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        job = mgr.enqueue_feed(msg["printer"] or None, msg["via"])
        connection.send_result(msg["id"], {"job": job["id"], "via": job.get("via", "")})


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/custom",
    vol.Required("action"): vol.In(["print", "delete"]),
    vol.Required("custom_id"): int,
    vol.Optional("via", default=""): vol.In(["", "browser"]),
    vol.Optional("printer", default=""): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_custom(hass, connection, msg):
    """Verlauf eigener Labels: erneut drucken oder loeschen."""
    if mgr := _need(hass, connection, msg):
        if msg["action"] == "delete":
            await mgr.custom_delete(msg["custom_id"])
            connection.send_result(msg["id"], {"ok": True})
            return
        job = mgr.custom_print(msg["custom_id"], msg["via"], msg["printer"] or None)
        if job:
            connection.send_result(msg["id"], {"job": job["id"], "via": job.get("via", "")})
        else:
            connection.send_error(msg["id"], "nothing", "Nichts zu drucken")


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/forget",
    vol.Required("device_ids"): [str],
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_forget(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        n = await mgr.forget(msg["device_ids"])
        connection.send_result(msg["id"], {"removed": n})


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/hide",
    vol.Required("device_id"): str,
    vol.Required("hidden"): bool,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_hide(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        await mgr.set_hidden(msg["device_id"], msg["hidden"])
        connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/job",
    vol.Optional("job_id", default=0): int,
    vol.Required("action"): vol.In(["delete", "retry", "reprint", "clear"]),
    vol.Optional("via"): vol.In(["", "browser"]),
})
@websocket_api.require_admin
@callback
def ws_job(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        if msg["action"] == "delete":
            mgr.delete_job(msg["job_id"])
        elif msg["action"] == "clear":
            mgr.clear_jobs()
        elif msg["action"] == "reprint":
            job = mgr.reprint_job(msg["job_id"], msg.get("via"))
            connection.send_result(msg["id"], {"ok": True, "job": job["id"] if job else None,
                                               "via": (job or {}).get("via", "")})
            return
        else:
            mgr.retry_job(msg["job_id"])
        connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/browser_status",
    vol.Optional("printer", default=""): str,
    vol.Optional("product", default=""): str,
    vol.Optional("status", default=""): str,
    vol.Optional("error", default=""): str,
})
@websocket_api.require_admin
@callback
def ws_browser_status(hass, connection, msg):
    """Statusabfrage des Druckers am Browser: Ergebnis fuer Anzeige und Sensoren uebernehmen."""
    import base64
    if mgr := _need(hass, connection, msg):
        if msg["error"]:
            st = {"ok": False, "text": msg["error"][:200], "at": time.time()}
        else:
            try:
                raw = base64.b64decode(msg["status"])
                errs = [t for b, t in printer.ERR1.items() if raw[8] & b] + [t for b, t in printer.ERR2.items() if raw[9] & b]
                txt = f"am Browser erreichbar, {raw[10]} mm Band" + (" – " + ", ".join(errs) if errs else "")
                st = {"ok": not errs, "text": txt, "at": time.time(), "width_mm": raw[10]}
            except (ValueError, IndexError):
                st = {"ok": False, "text": "keine gueltige Statusmeldung", "at": time.time()}
        targets = [msg["printer"]] if msg["printer"] else [p["id"] for p in mgr.printers() if p["kind"] == "browser"]
        for pid in targets:
            mgr.set_state(pid, st)
            if msg["product"] and not msg["error"]:
                mgr.rename_printer(pid, msg["product"])
        mgr.notify()
        connection.send_result(msg["id"], {"printer": st})


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/browser_claim",
    vol.Required("job_id"): int,
})
@websocket_api.require_admin
@callback
def ws_browser_claim(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        connection.send_result(msg["id"], {"ok": mgr.browser_claim(msg["job_id"])})


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/browser_job",
    vol.Required("job_id"): int,
    vol.Required("status"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_browser_job(hass, connection, msg):
    import base64
    if mgr := _need(hass, connection, msg):
        try:
            st = base64.b64decode(msg["status"])
            res = await mgr.browser_start(msg["job_id"], st)
        except JobTaken:
            connection.send_result(msg["id"], {"taken": True})
            return
        except (PrinterError, ValueError) as err:
            await mgr.browser_finish(msg["job_id"], False, str(err))
            connection.send_result(msg["id"], {"error": str(err)})
            return
        connection.send_result(msg["id"], {
            "init": base64.b64encode(res["init"]).decode(),
            "data": base64.b64encode(res["data"]).decode(),
            "copies": res["copies"],
            "pages": res.get("pages", 1),
        })


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/browser_done",
    vol.Required("job_id"): int,
    vol.Required("ok"): bool,
    vol.Optional("error", default=""): str,
    vol.Optional("status", default=""): str,
    vol.Optional("unreachable", default=False): bool,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_browser_done(hass, connection, msg):
    import base64
    if mgr := _need(hass, connection, msg):
        st = None
        if msg["status"]:
            try:
                st = base64.b64decode(msg["status"])
            except ValueError:
                st = None
        await mgr.browser_finish(msg["job_id"], msg["ok"], msg["error"][:200], st, msg["unreachable"])
        connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command({vol.Required("type"): "ptoucher/power", vol.Required("printer"): str,
                                   vol.Optional("ac"): vol.All(int, vol.Range(min=0, max=6)),
                                   vol.Optional("battery"): vol.All(int, vol.Range(min=0, max=6))})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_power(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        vals = {k: msg[k] for k in ("ac", "battery") if k in msg}
        try:
            res = await mgr.power(msg["printer"], vals or None)
        except (PrinterError, OSError) as err:
            connection.send_error(msg["id"], "printer", str(err))
            return
        connection.send_result(msg["id"], res)


@websocket_api.websocket_command({vol.Required("type"): "ptoucher/check"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_check(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        connection.send_result(msg["id"], await mgr.check_printer())


def _urls(hass) -> dict:
    out = {}
    for key, kw in (("internal", {"allow_external": False, "allow_cloud": False}),
                    ("external", {"allow_internal": False, "prefer_external": True})):
        try:
            out[key] = get_url(hass, **kw)
        except NoURLAvailableError:
            out[key] = ""
    return out


ORIENT_KEYS = ["horizontal", "vertical", "stacked"]
JOB_KEYS = ("auto_cut", "half_cut", "chain", "margin_mm", "font", "trail_mm", "max_len_mm", "orientation", "frame", "high_res", "mirror", "invert",
            "image", "image_pos", "qr_pos")


def clean_job_opts(raw: dict | None) -> dict:
    """Pro-Auftrag-Optionen pruefen; Unbekanntes und Falsches faellt weg."""
    out = {}
    for k, v in (raw or {}).items():
        try:
            if k in ("auto_cut", "half_cut", "chain", "high_res", "mirror", "invert"):
                out[k] = bool(v)
            elif k == "font" and font_valid(v):
                out[k] = v
            elif k == "orientation" and v in ORIENT_KEYS:
                out[k] = v
            elif k == "frame" and v in FRAME_KEYS:
                out[k] = v
            elif k == "image" and (v == "" or re.fullmatch(r"[a-z0-9_-]{1,64}", str(v))):
                out[k] = str(v)
            elif k == "image_pos" and v in POS_KEYS:
                out[k] = v
            elif k == "qr_pos" and v in POS_KEYS + ["auto"]:
                out[k] = v
            elif k == "margin_mm":
                out[k] = max(1.0, min(30.0, float(v)))
            elif k == "trail_mm":
                out[k] = max(0.0, min(30.0, float(v)))
            elif k == "max_len_mm":
                out[k] = 0.0 if v in (None, "") else max(0.0, min(1000.0, float(v)))
        except (TypeError, ValueError):
            continue
    return out


def font_valid(fid) -> bool:
    """Mitgelieferte Schrift oder vorhandene eigene Schrift."""
    if fid in FONTS:
        return True
    if isinstance(fid, str) and fid.startswith(USER_FONT_PREFIX) and printer.USER_FONT_DIR is not None:
        # aus der zwischengespeicherten Liste statt Dateizugriff in der Ereignisschleife
        return Path(fid[len(USER_FONT_PREFIX):]).name in _USER_FONTS
    return False


_USER_FONTS: set[str] = set()


def _scan_user_fonts() -> list[str]:
    """Dateinamen der eigenen Schriften (Dateizugriff: nur im Hintergrund aufrufen, nicht in der Ereignisschleife)."""
    d = printer.USER_FONT_DIR
    if d is None or not d.is_dir():
        return []
    return sorted(f.name for f in d.iterdir() if f.suffix.lower() in (".ttf", ".otf"))


async def refresh_user_fonts(hass, mgr) -> None:
    """Liste der eigenen Schriften im Hintergrund neu einlesen (beim Start und nach Hinzufuegen/Entfernen)."""
    mgr.user_fonts = await hass.async_add_executor_job(_scan_user_fonts)
    _USER_FONTS.clear()
    _USER_FONTS.update(mgr.user_fonts)


def _user_font_url(hass, name: str) -> str:
    """Signierte Adresse einer eigenen Schrift: FontFace im Browser kann keinen Anmelde-Header mitschicken."""
    path = f"{USER_FONTS_URL}/{quote(name)}"
    signed = async_sign_path(hass, path, USER_FONT_URL_LIFETIME)
    return f"{path}?{signed.rpartition('?')[2]}"


class UserFontView(HomeAssistantView):
    """Eigene Schriften nur mit Anmeldung oder signierter Adresse ausliefern."""

    url = USER_FONTS_URL + "/{name}"
    name = "api:ptoucher:userfont"
    requires_auth = True

    async def get(self, request: web.Request, name: str) -> web.StreamResponse:
        # nur Dateien aus der eingelesenen Liste - damit ist auch kein Pfad ausserhalb moeglich
        if name not in _USER_FONTS or printer.USER_FONT_DIR is None:
            raise web.HTTPNotFound
        return web.FileResponse(printer.USER_FONT_DIR / name)


def font_list(mgr) -> list[dict]:
    """Schriften fuer die Auswahl: mitgelieferte (ohne entfernte) und eigene (aus der zwischengespeicherten Liste,
    damit die Ereignisschleife nie auf Dateizugriffe wartet)."""
    hidden = set(mgr.setting("fonts_hidden") or [])
    out = [{"id": fid, "label": label, "url": f"{FONTS_URL}/{fname}" if fname else "", "user": False}
           for fid, (label, fname) in FONTS.items() if fid == DEFAULT_FONT or fid not in hidden]
    for name in getattr(mgr, "user_fonts", None) or []:
        out.append({"id": USER_FONT_PREFIX + name, "label": Path(name).stem.replace("_", " "),
                    "url": _user_font_url(mgr.hass, name), "user": True})
    return out


SETTING_KEYS = {
    "auto_cut": bool, "half_cut": bool, "chain": bool, "ask_on_new": bool, "auto_print": bool,
    "show_sidebar": bool, "margin_mm": float, "trail_mm": float, "max_len_mm": float, "copies": int, "font": str, "orientation": str, "frame": str, "high_res": bool, "mirror": bool, "invert": bool, "image": str, "image_pos": str, "qr_pos": str, "mqtt_enabled": bool, "mqtt_topic": str,
    "default_fields": list, "field_order": list, "default_printer": str, "notify_targets": list, "language": str,
    "keep_new_h": float, "keep_hidden_d": float, "keep_printed_d": float, "keep_queue_d": float, "url_mode": str, "custom_url": str,
    "fonts_hidden": list, "show_previews": bool, "expert_mode": bool,
}


@websocket_api.websocket_command({vol.Required("type"): "ptoucher/settings"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_settings(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        connection.send_result(msg["id"], {
            "settings": {**{k: mgr.setting(k) for k in SETTING_KEYS},
                         "default_printer": (mgr.printer() or {}).get("id", "")},
            "printers": [{"id": p["id"], "name": p["name"], "kind": p["kind"], "caps": caps_for(p["name"]),
                          **mgr.tape_info(p["id"])} for p in mgr.printers()],
            "urls": _urls(hass),
            "fonts": font_list(mgr),
            "fonts_hidden": [{"id": f, "label": FONTS[f][0]} for f in (mgr.setting("fonts_hidden") or []) if f in FONTS],
            "printer_device_id": _printer_device_id(hass, mgr),
            "notify_targets": _mobile_targets(hass),
        })


def _mobile_targets(hass) -> list[dict]:
    """Handys/Tablets mit der Home-Assistant-App (notify.mobile_app_…), mit lesbarem Namen."""
    from homeassistant.util import slugify
    names = {}
    for e in hass.config_entries.async_entries("mobile_app"):
        dn = e.data.get("device_name") or e.title
        if dn:
            names[f"mobile_app_{slugify(dn)}"] = dn
    svcs = sorted(s for s in hass.services.async_services().get("notify", {}) if s.startswith("mobile_app_"))
    return [{"id": s, "name": names.get(s) or s.removeprefix("mobile_app_").replace("_", " ")} for s in svcs]


def _printer_device_id(hass, mgr) -> str:
    """Geraet des Druckers selbst (fuer den Link zur Geraeteseite)."""
    dev = dr.async_get(hass).async_get_device_by_identifier((DOMAIN, mgr.entry.entry_id), mgr.entry.entry_id)
    return dev.id if dev else ""


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/set",
    vol.Required("key"): vol.In(list(SETTING_KEYS)),
    vol.Required("value"): vol.Any(bool, int, float, str, list),
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_set(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        key, value = msg["key"], msg["value"]
        try:
            if key == "font":
                if not font_valid(value):
                    raise ValueError("unbekannte Schrift")
            elif key == "orientation":
                if value not in ORIENT_KEYS:
                    raise ValueError("unbekannte Ausrichtung")
            elif key == "frame":
                if value not in FRAME_KEYS:
                    raise ValueError("unbekannter Rahmen")
            elif key == "image":
                if value and not mgr.image_exists(value):
                    raise ValueError("unbekanntes Bild")
            elif key == "image_pos":
                if value not in POS_KEYS:
                    raise ValueError("unbekannte Lage")
            elif key == "qr_pos":
                if value not in POS_KEYS + ["auto"]:
                    raise ValueError("unbekannte Lage")
            elif key == "mqtt_topic":
                value = str(value).strip().strip("/")
                if not value or any(c in value for c in "#+ "):
                    raise ValueError("ungueltiges Thema (keine Leerzeichen, kein # oder +)")
            elif key == "url_mode":
                if value not in ("internal", "custom"):
                    raise ValueError("unbekannter Modus")
            elif key == "custom_url":
                value = str(value).strip()
            elif key == "language":
                if value != "auto" and value not in LANGUAGES:
                    raise ValueError("unbekannte Sprache")
            elif key == "notify_targets":
                avail = {t["id"] for t in _mobile_targets(hass)}
                value = [str(t).removeprefix("notify.") for t in value if str(t).removeprefix("notify.") in avail]
            elif key == "default_printer":
                if value not in mgr.printer_ids():
                    raise ValueError("unbekannter Drucker")
            elif key == "field_order":
                base = [FIELD_NAME, FIELD_ENTITY, FIELD_AREA, FIELD_INTEGRATION, FIELD_APP]
                value = [f for f in value if f in base]
                value = list(dict.fromkeys(value)) + [f for f in base if f not in value]
            elif key == "default_fields":
                value = [f for f in ALL_FIELDS if f in value]
                if not value:
                    raise ValueError("mindestens ein Feld")
            elif key in ("keep_new_h", "keep_hidden_d", "keep_printed_d", "keep_queue_d"):
                value = max(0.0, min(8760.0, float(value)))
            elif key == "margin_mm":
                value = max(1.0, min(30.0, float(value)))
            elif key == "trail_mm":
                value = max(0.0, min(30.0, float(value)))
            elif key == "max_len_mm":
                # leer oder 0 = keine Begrenzung (Standard)
                value = 0.0 if value in (None, "") else max(0.0, min(1000.0, float(value)))
            elif key == "copies":
                value = max(1, min(10, int(value)))
            else:
                value = SETTING_KEYS[key](value)
        except (TypeError, ValueError) as err:
            connection.send_error(msg["id"], "invalid", str(err))
            return
        await mgr.set_option(key, value)
        connection.send_result(msg["id"], {"ok": True, "value": value})


@websocket_api.websocket_command({
    vol.Required("type"): "ptoucher/preview",
    vol.Required("font"): str,
    vol.Optional("lines"): [str],
    vol.Optional("qr", default=True): bool,
    vol.Optional("qr_text", default=""): str,
    vol.Optional("orientation"): vol.In(ORIENT_KEYS),
    vol.Optional("cable"): dict,
    vol.Optional("opts"): dict,
    vol.Optional("device_id"): str,
    vol.Optional("fields"): [str],
    vol.Optional("texts"): {str: str},
    vol.Optional("printer"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_preview(hass, connection, msg):
    if mgr := _need(hass, connection, msg):
        import base64

        if msg.get("device_id"):
            # Vorschau eines Geraetelabels, so wie es mit den gewaehlten Feldern gedruckt wuerde
            res = mgr.lines_for(msg["device_id"], msg.get("fields") or mgr.opts.get(CONF_FIELDS) or DEFAULTS[CONF_FIELDS],
                                msg.get("texts"))
            if res is None:
                connection.send_error(msg["id"], "not_found", "Gerät nicht gefunden")
                return
            _name, lines, url = res
            lines = [l for l in lines if l.strip()]
        else:
            lines = msg.get("lines") if "lines" in msg else ["Küchenlampe", "Küche"]
            lines = [l for l in lines if l.strip()]
            if msg["qr_text"].strip():
                url = msg["qr_text"].strip()
            else:
                url = mgr.qr_base() if msg["qr"] else None
        if not lines and not url:
            lines = [" "]
        # Vorschau in der Breite des eingelegten Bands (unbekannt = 12 mm)
        pid = msg.get("printer") or (msg.get("opts") or {}).get("printer") or None
        mm = mgr.tape_mm(pid) or 12
        pins = printer.TAB.get(mm, printer.TAB[12])[1]
        png = await hass.async_add_executor_job(
            printer.render_preview, lines, url, msg["font"], pins, 3,
            msg.get("orientation") or mgr.setting("orientation") or "horizontal",
            msg.get("cable"), {**mgr.print_settings(), **clean_job_opts(msg.get("opts"))})
        connection.send_result(msg["id"], {"png": base64.b64encode(png).decode()})


WS_COMMANDS = [ws_label_hist, ws_feed_cut, ws_power, ws_font_add, ws_font_remove, ws_font_restore, ws_settings_reset, ws_images, ws_image_add, ws_image_delete, ws_data, ws_search, ws_print, ws_print_strip, ws_print_custom, ws_custom, ws_hide, ws_forget, ws_job, ws_check,
               ws_settings, ws_set, ws_preview, ws_browser_status, ws_browser_claim, ws_browser_job, ws_browser_done]


async def _setup_panel(hass: HomeAssistant, show: bool) -> None:
    if not hass.data.get(f"{DOMAIN}_static"):
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(
                    PANEL_JS_URL,
                    str(Path(__file__).parent / "frontend" / "panel.js"),
                    False,
                ),
                StaticPathConfig(
                    FONTS_URL,
                    str(Path(__file__).parent / "fonts"),
                    True,
                ),
            ]
        )
        hass.http.register_view(UserFontView())
        for cmd in WS_COMMANDS:
            websocket_api.async_register_command(hass, cmd)
        hass.data[f"{DOMAIN}_static"] = True
    await panel_custom.async_register_panel(
        hass,
        webcomponent_name="ptoucher-panel",
        frontend_url_path=PANEL_URL,
        module_url=f"{PANEL_JS_URL}?v={int(time.time())}",
        sidebar_title="P-Toucher" if show else None,
        sidebar_icon="mdi:label-multiple-outline" if show else None,
        require_admin=True,
        config={},
    )


# ---------- Setup ----------
def _migrate_printer(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Fruehere Fassung: Drucker stand in den Optionen. Einmalig als Untereintrag anlegen.
    Ausserdem: Anschlussart hinter jeden Druckernamen schreiben."""
    subs = [s for s in entry.subentries.values() if s.subentry_type == SUBENTRY_PRINTER]
    taken = [s.title for s in subs if title_fits(s.title, s.data.get("mac"))]
    for sub in subs:
        if title_fits(sub.title, sub.data.get("mac")):
            continue
        want = printer_title(sub.data.get("name") or sub.title, sub.data.get("mac"), taken)
        taken.append(want)
        hass.config_entries.async_update_subentry(entry, sub, title=want, data={**sub.data, "name": want})
    if subs:
        return
    mac = str(entry.options.get(CONF_PRINTER_MAC) or "")
    if not mac:
        return
    from types import MappingProxyType
    from homeassistant.config_entries import ConfigSubentry
    name = printer_title(entry.options.get(CONF_PRINTER_NAME) or "P-Touch", mac)
    hass.config_entries.async_add_subentry(entry, ConfigSubentry(
        data=MappingProxyType({"mac": mac, "adapter": str(entry.options.get(CONF_ADAPTER) or ""), "name": name}),
        subentry_type=SUBENTRY_PRINTER, title=name, unique_id=mac,
    ))
    if entry.title != "P-Toucher":
        hass.config_entries.async_update_entry(entry, title="P-Toucher")


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    _migrate_printer(hass, entry)
    printer.USER_FONT_DIR = Path(hass.config.path("ptoucher_fonts"))
    await hass.async_add_executor_job(lambda: printer.USER_FONT_DIR.mkdir(parents=True, exist_ok=True))
    mgr = LabelManager(hass, entry)
    await refresh_user_fonts(hass, mgr)
    await mgr.async_start()
    await mgr.mqtt_update()
    entry.runtime_data = mgr
    hass.data[DOMAIN] = mgr

    def _pid(call: ServiceCall) -> str | None:
        """Drucker aus der Aktion: ID oder Name; leer = Standarddrucker."""
        want = str(call.data.get("printer") or "").strip()
        if not want:
            return None
        for p in mgr.printers():
            if want in (p["id"], p["name"]):
                return p["id"]
        raise vol.Invalid(f"Drucker nicht gefunden: {want}")

    async def _svc_print_device(call: ServiceCall) -> None:
        mgr.enqueue(call.data["device_id"], call.data.get("fields"), printer=_pid(call))

    async def _svc_print_last(call: ServiceCall) -> None:
        await mgr.print_last()

    hass.services.async_register(
        DOMAIN, "print_device", _svc_print_device,
        schema=vol.Schema({vol.Required("device_id"): str, vol.Optional("fields"): [str],
                           vol.Optional("printer"): cv.string}),
    )
    hass.services.async_register(DOMAIN, "print_last", _svc_print_last)

    async def _svc_print_text(call: ServiceCall) -> None:
        d = call.data
        mgr.enqueue_custom([d.get(f"line{i}", "") for i in range(1, printer.MAX_LINES + 1)],
                           d.get("qr", ""), copies=d.get("copies"), printer=_pid(call))

    async def _svc_print_cable(call: ServiceCall) -> None:
        d = call.data
        mgr.enqueue_custom([], None, {"text": d["text"], "diameter": d.get("diameter", 6),
                                      "kind": d.get("type", "flag"), "qr": d.get("qr", "")},
                           copies=d.get("copies"), printer=_pid(call))

    hass.services.async_register(
        DOMAIN, "print_text", _svc_print_text,
        schema=vol.Schema({
            vol.Optional("line1", default=""): cv.string, vol.Optional("line2", default=""): cv.string,
            vol.Optional("line3", default=""): cv.string, vol.Optional("qr", default=""): cv.string,
            **{vol.Optional(f"line{i}", default=""): cv.string for i in range(4, 13)},
            vol.Optional("copies"): vol.All(vol.Coerce(int), vol.Range(min=1, max=20)),
            vol.Optional("printer"): cv.string,
        }),
    )
    hass.services.async_register(
        DOMAIN, "print_cable", _svc_print_cable,
        schema=vol.Schema({
            vol.Required("text"): cv.string,
            vol.Optional("diameter", default=6): vol.All(vol.Coerce(float), vol.Range(min=1, max=60)),
            vol.Optional("type", default="flag"): vol.In(["flag", "wrap"]),
            vol.Optional("qr", default=""): cv.string,
            vol.Optional("copies"): vol.All(vol.Coerce(int), vol.Range(min=1, max=20)),
            vol.Optional("printer"): cv.string,
        }),
    )

    await _setup_panel(hass, mgr.opts.get(CONF_SHOW_SIDEBAR, True))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_update_listener))
    return True


def _pairing_issue(hass: HomeAssistant, mac: str, adapter: str) -> None:
    from homeassistant.helpers import issue_registry as ir
    ir.async_create_issue(
        hass, DOMAIN, f"remove_pairing_{mac.replace(':', '').lower()}",
        is_fixable=True, is_persistent=False, severity=ir.IssueSeverity.WARNING,
        translation_key="remove_pairing", translation_placeholders={"mac": mac},
        data={"mac": mac, "adapter": adapter},
    )


async def _update_listener(hass: HomeAssistant, entry: ConfigEntry) -> None:
    mgr = entry.runtime_data
    subs = {sid for sid, s in entry.subentries.items() if s.subentry_type == SUBENTRY_PRINTER}
    if subs != mgr._subs:
        # Drucker hinzugefuegt oder entfernt: bei entferntem Bluetooth-Drucker die Kopplung anbieten
        for p in mgr._known_printers:
            if p["id"] not in subs and p["kind"] == "bt" and _is_bt_mac(p["mac"]) \
                    and not any(o["mac"] == p["mac"] for o in mgr.printers()):
                _pairing_issue(hass, p["mac"], p["adapter"])
        await hass.config_entries.async_reload(entry.entry_id)
        return
    new = {**DEFAULTS, **entry.options}
    changed = {k for k in new if new.get(k) != mgr.opts.get(k)}
    if changed and not changed <= LIVE_KEYS:
        await hass.config_entries.async_reload(entry.entry_id)
        return
    sidebar_changed = CONF_SHOW_SIDEBAR in changed
    mgr.opts = new
    if sidebar_changed:
        frontend.async_remove_panel(hass, PANEL_URL, warn_if_unknown=False)
        await _setup_panel(hass, bool(new.get(CONF_SHOW_SIDEBAR, True)))
    mgr.notify()


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Nach dem Loeschen: bei Bluetooth-Druckern anbieten, die Kopplung zu entfernen."""
    seen = set()
    for sub in entry.subentries.values():
        if sub.subentry_type != SUBENTRY_PRINTER:
            continue
        mac = str(sub.data.get("mac") or "")
        if _is_bt_mac(mac) and mac not in seen:
            seen.add(mac)
            _pairing_issue(hass, mac, str(sub.data.get("adapter") or ""))
    mac = str(entry.options.get(CONF_PRINTER_MAC) or "")
    if _is_bt_mac(mac) and mac not in seen:
        _pairing_issue(hass, mac, str(entry.options.get(CONF_ADAPTER) or ""))


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if ok:
        entry.runtime_data.stop()
        hass.data.pop(DOMAIN, None)
        frontend.async_remove_panel(hass, PANEL_URL)
        hass.services.async_remove(DOMAIN, "print_device")
        hass.services.async_remove(DOMAIN, "print_last")
    return ok
