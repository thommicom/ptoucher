"""Einrichtungsassistent fuer P-Touch Label."""
from __future__ import annotations

import logging

import voluptuous as vol

from homeassistant import config_entries
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import selector
from homeassistant.helpers.network import NoURLAvailableError, get_url

from . import _all_devices, bt, models
from .const import (
    ALL_FIELDS,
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
    DEFAULT_FONT,
    FONTS,
    LANGUAGES,
)
from .printer import PrinterError, query_status

SUBENTRY_PRINTER = "printer"

_LOGGER = logging.getLogger(__name__)

def _dev_entry_ids(dev) -> list:
    """Config-Entry-ID eines Geraets."""
    cid = getattr(dev, "config_entry_id", None)
    return [cid] if cid else []


TXT = {
    "de": {"unsuit": "nicht geeignet, kein P-Touch", "br_hint": "Wichtig: Drucker am Webbrowser – nach der Einrichtung die P-Toucher-Seite in Chrome oder Edge öffnen, Einstellungen → „Drucker auswählen …“. Alternativ fragt der Browser beim ersten Druck danach.", "browser_opt": "USB am Webbrowser – Drucker hängt am Rechner, auf dem die P-Toucher-Seite offen ist (nur Chrome/Edge über HTTPS)", "paired": "schon gekoppelt", "unpaired": "noch nicht gekoppelt", "rescan": "Nicht dabei – erneut suchen", "m_tested": "getestet", "m_likely": "wahrscheinlich kompatibel", "m_untested": "ungetestet", "m_unknown": "unbekanntes Modell, ohne Gewähr","name": "Gerätename", "entity": "Entitäts-ID", "area": "Bereich", "qr": "QR-Code",
           "adapter": "Bluetooth-Adapter", "ble": "BLE", "free": "BLE aus – sicher nutzbar, ohne Nebenwirkungen (empfohlen)", "ble_none": "BLE an, derzeit nichts empfangen – nutzbar, BLE wird dort aber abgeschaltet", "ble_rx": "BLE an, empfängt gerade {n} Geräte{via} – wird für anderes verwendet, nicht empfohlen", "via": " (z. B. für {who})", "notrec": "nicht empfohlen", "inuse": "in Benutzung",
           "hint": "Mehrere Adapter machen BLE – auf einen davon kannst du ruhig verzichten.",
           "used": "Wird gerade für BLE genutzt", "off": " – wird dort abgeschaltet.", "unused": "Wird gerade nicht für BLE genutzt.",
           "ok": "Gekoppelt und erreichbar, {w} mm Band erkannt.", "note": " Hinweis: "},
    "en": {"unsuit": "not suitable, not a P-Touch", "br_hint": "Important: printer on the web browser – after setup, open the P-Toucher page in Chrome or Edge, Settings → “Choose printer …”. Alternatively the browser asks for it on the first print.", "browser_opt": "USB on the web browser – printer plugged into the computer that has the P-Toucher page open (Chrome/Edge over HTTPS only)", "paired": "already paired", "unpaired": "not paired yet", "rescan": "Not listed – search again", "m_tested": "tested", "m_likely": "likely compatible", "m_untested": "untested", "m_unknown": "unknown model, no guarantee","name": "Device name", "entity": "Entity ID", "area": "Area", "qr": "QR code",
           "adapter": "Bluetooth adapter", "ble": "BLE", "free": "BLE off – safe to use, no side effects (recommended)", "ble_none": "BLE on, nothing received right now – usable, but BLE will be switched off there", "ble_rx": "BLE on, currently receiving {n} devices{via} – used for something else, not recommended", "via": " (e.g. for {who})", "notrec": "not recommended", "inuse": "in use",
           "hint": "Several adapters do BLE – you can safely spare one of them.",
           "used": "Currently used for BLE", "off": " – will be switched off there.", "unused": "Not used for BLE right now.",
           "ok": "Paired and reachable, {w} mm tape detected.", "note": " Note: "},
    "fr": {"unsuit": "inadaptée, pas une P-Touch", "br_hint": "Important : imprimante sur le navigateur web – après la configuration, ouvrez la page P-Toucher dans Chrome ou Edge, Paramètres → « Choisir l'imprimante … ». Sinon, le navigateur la demande à la première impression.", "browser_opt": "USB sur le navigateur web – imprimante branchée sur l'ordinateur où la page P-Toucher est ouverte (Chrome/Edge en HTTPS uniquement)", "paired": "déjà appairée", "unpaired": "pas encore appairée", "rescan": "Absente – rechercher à nouveau", "m_tested": "testée", "m_likely": "probablement compatible", "m_untested": "non testée", "m_unknown": "modèle inconnu, sans garantie","name": "Nom de l'appareil", "entity": "ID d'entité", "area": "Pièce", "qr": "Code QR",
           "adapter": "Adaptateur Bluetooth", "ble": "BLE", "free": "BLE inactif – utilisable sans risque, sans effet secondaire (recommandé)", "ble_none": "BLE actif, rien reçu pour l'instant – utilisable, mais le BLE y sera désactivé", "ble_rx": "BLE actif, reçoit actuellement {n} appareils{via} – utilisé pour autre chose, déconseillé", "via": " (p. ex. pour {who})", "notrec": "déconseillé", "inuse": "utilisé",
           "hint": "Plusieurs adaptateurs font du BLE – vous pouvez sans problème vous passer de l'un d'eux.",
           "used": "Utilisé actuellement pour le BLE", "off": " – y sera désactivé.", "unused": "Pas utilisé pour le BLE en ce moment.",
           "ok": "Appairée et joignable, ruban de {w} mm détecté.", "note": " Remarque : "},
    "es": {"unsuit": "no adecuada, no es una P-Touch", "br_hint": "Importante: impresora en el navegador web – tras la configuración, abre la página de P-Toucher en Chrome o Edge, Ajustes → «Elegir impresora …». Si no, el navegador la pide en la primera impresión.", "browser_opt": "USB en el navegador web – impresora conectada al ordenador con la página de P-Toucher abierta (solo Chrome/Edge por HTTPS)", "paired": "ya emparejada", "unpaired": "aún no emparejada", "rescan": "No aparece – buscar de nuevo", "m_tested": "probada", "m_likely": "probablemente compatible", "m_untested": "sin probar", "m_unknown": "modelo desconocido, sin garantía","name": "Nombre del dispositivo", "entity": "ID de entidad", "area": "Área", "qr": "Código QR",
           "adapter": "Adaptador Bluetooth", "ble": "BLE", "free": "BLE desactivado – uso seguro, sin efectos secundarios (recomendado)", "ble_none": "BLE activo, no recibe nada ahora – se puede usar, pero el BLE se desactivará allí", "ble_rx": "BLE activo, recibe ahora {n} dispositivos{via} – se usa para otra cosa, no recomendado", "via": " (p. ej. para {who})", "notrec": "no recomendado", "inuse": "en uso",
           "hint": "Varios adaptadores hacen BLE – puedes prescindir tranquilamente de uno.",
           "used": "Se usa ahora para BLE", "off": " – se desactivará allí.", "unused": "No se usa ahora para BLE.",
           "ok": "Emparejada y accesible, cinta de {w} mm detectada.", "note": " Aviso: "},
    "it": {"unsuit": "non adatta, non è una P-Touch", "br_hint": "Importante: stampante sul browser web – dopo la configurazione apri la pagina P-Toucher in Chrome o Edge, Impostazioni → «Scegli stampante …». In alternativa il browser la chiede alla prima stampa.", "browser_opt": "USB sul browser web – stampante collegata al computer con la pagina P-Toucher aperta (solo Chrome/Edge via HTTPS)", "paired": "già associata", "unpaired": "non ancora associata", "rescan": "Non presente – cerca di nuovo", "m_tested": "testata", "m_likely": "probabilmente compatibile", "m_untested": "non testata", "m_unknown": "modello sconosciuto, senza garanzia","name": "Nome dispositivo", "entity": "ID entità", "area": "Area", "qr": "Codice QR",
           "adapter": "Adattatore Bluetooth", "ble": "BLE", "free": "BLE disattivo – uso sicuro, senza effetti collaterali (consigliato)", "ble_none": "BLE attivo, nulla ricevuto ora – utilizzabile, ma lì il BLE verrà disattivato", "ble_rx": "BLE attivo, riceve ora {n} dispositivi{via} – usato per altro, sconsigliato", "via": " (ad es. per {who})", "notrec": "sconsigliato", "inuse": "in uso",
           "hint": "Più adattatori fanno BLE – puoi tranquillamente rinunciare a uno.",
           "used": "Usato ora per BLE", "off": " – lì verrà disattivato.", "unused": "Non usato ora per BLE.",
           "ok": "Associata e raggiungibile, nastro da {w} mm rilevato.", "note": " Nota: "},
}


def _lg(hass: HomeAssistant, setting) -> str:
    code = setting if setting and setting != "auto" else (hass.config.language or "en")
    code = str(code).lower()[:2]
    return code if code in TXT else "en"


def _notify_targets(hass: HomeAssistant) -> list[str]:
    return sorted(s for s in hass.services.async_services().get("notify", {})
                  if s.startswith("mobile_app_"))


def _external_url(hass: HomeAssistant) -> str:
    try:
        return get_url(hass, allow_internal=False, prefer_external=True)
    except NoURLAvailableError:
        return ""


def _default_url(hass: HomeAssistant) -> str:
    try:
        return get_url(hass, allow_external=False, allow_cloud=False)
    except NoURLAvailableError:
        return "http://homeassistant.local:8123"


def _settings_schema(hass: HomeAssistant, v: dict, lang: str = "en") -> vol.Schema:
    targets = _notify_targets(hass)
    cur_targets = v.get(CONF_NOTIFY_TARGETS) or []
    if isinstance(cur_targets, str):
        cur_targets = [t.strip() for t in cur_targets.split(",") if t.strip()]
    return vol.Schema(
        {
            vol.Required("url_mode", default=v.get("url_mode") or "internal"): selector.SelectSelector(
                selector.SelectSelectorConfig(options=["internal", "custom"], translation_key="url_mode",
                                              mode=selector.SelectSelectorMode.LIST)),
            vol.Optional("custom_url", default=v.get("custom_url") or _external_url(hass)): str,
            vol.Required(CONF_FIELDS, default=v.get(CONF_FIELDS) or DEFAULTS[CONF_FIELDS]):
                selector.SelectSelector(selector.SelectSelectorConfig(
                    options=[selector.SelectOptionDict(value=f, label=TXT[lang][f]) for f in ALL_FIELDS],
                    multiple=True, mode=selector.SelectSelectorMode.LIST)),
            vol.Required("font", default=v.get("font") or DEFAULT_FONT):
                selector.SelectSelector(selector.SelectSelectorConfig(
                    options=[selector.SelectOptionDict(value=k, label=l) for k, (l, _f) in FONTS.items()],
                    mode=selector.SelectSelectorMode.DROPDOWN)),
            vol.Required(CONF_ASK_ON_NEW, default=v.get(CONF_ASK_ON_NEW, True)): bool,
            vol.Required(CONF_SHOW_SIDEBAR, default=v.get(CONF_SHOW_SIDEBAR, True)): bool,
        }
    )


from .flow_texts import LABELS as _LABELS, STEPS as _STEPS


class _Ph(dict):
    def __missing__(self, k):
        return ""


def _steptext(lang: str, step: str, **ph) -> dict:
    """Titel/Text eines Schritts in der gewaehlten Sprache (unabhaengig von der Sprache der Oberflaeche)."""
    t, d = _STEPS.get(lang, _STEPS["en"]).get(step, ["", ""])
    ph = _Ph({k: str(v) for k, v in ph.items()})
    lab = _LABELS.get(lang, _LABELS["en"])
    return {**lab.get("_common", {}), **lab.get(step, {}), "_t": t.format_map(ph), "_d": d.format_map(ph), **ph}


def _is_ptouch(text: str) -> bool:
    """P-Touch-Labeldrucker (PT-...)? Blattdrucker (HL-, MFC-, DCP-) und QL-Drucker passen nicht."""
    up = (text or "").upper().replace("_", "-")
    return "PT-" in up or "P-TOUCH" in up or "PTOUCH" in up


class PtouchConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    def __init__(self) -> None:
        self._adapters: list[dict] = []
        self._adapter: dict | None = None
        self._printers: list[dict] = []
        self._printer: dict | None = None
        self._status_text = ""
        self._lang = "auto"
        self._unsuitable: set[str] = set()

    # 0) Sprache
    async def async_step_user(self, user_input=None):
        detected = (self.hass.config.language or "en").lower()[:2]
        if detected not in LANGUAGES:
            detected = "en"
        if user_input is not None:
            self._lang = user_input["language"]
            return await self.async_step_source()
        return self.async_show_form(
            step_id="user",
            data_schema=vol.Schema({vol.Required("language", default=detected): selector.SelectSelector(
                selector.SelectSelectorConfig(
                    options=[selector.SelectOptionDict(value=k, label=v) for k, v in LANGUAGES.items()],
                    mode=selector.SelectSelectorMode.DROPDOWN))}),
            description_placeholders={"detected": LANGUAGES[detected]},
        )

    # 0b) Weg zum Drucker: Bluetooth oder schon in Home Assistant / Netzwerk
    async def async_step_source(self, user_input=None):
        return self.async_show_menu(step_id="source", menu_options=["adapter", "usb", "browser", "network"], description_placeholders=_steptext(_lg(self.hass, self._lang), "source"))

    def _ha_printers(self) -> dict[str, str]:
        """Brother-Geraete, die schon in Home Assistant stecken, mit Netzwerkadresse."""
        from homeassistant.helpers import device_registry as dr
        out: dict[str, str] = {}
        for dev in _all_devices(dr.async_get(self.hass)):
            if "brother" not in (dev.manufacturer or "").lower():
                continue
            host = None
            for eid in _dev_entry_ids(dev):
                e = self.hass.config_entries.async_get_entry(eid)
                if e and e.domain != DOMAIN:
                    host = e.data.get("host") or e.data.get("ip_address") or host
            if host:
                name = dev.name_by_user or dev.name or dev.model or "Brother"
                key = f"tcp:{host}:9100"
                out[key] = f"{name} ({dev.model or '?'}, {host})"
                if not _is_ptouch(f"{dev.model or ''} {dev.name or ''}"):
                    self._unsuitable.add(key)
        return out

    async def _mdns_printers(self) -> dict[str, str]:
        """Label-Drucker im WLAN/Netzwerk per mDNS suchen (Brother, PT-, QL-)."""
        import asyncio
        out: dict[str, str] = {}
        try:
            from homeassistant.components import zeroconf as hz
            from zeroconf.asyncio import AsyncServiceBrowser, AsyncServiceInfo
            aiozc = await hz.async_get_async_instance(self.hass)
            names: set = set()

            def _seen(zeroconf, service_type, name, state_change):  # noqa: ARG001
                names.add((service_type, name))

            types = ["_pdl-datastream._tcp.local.", "_printer._tcp.local.", "_ipp._tcp.local."]
            browser = AsyncServiceBrowser(aiozc.zeroconf, types, handlers=[_seen])
            await asyncio.sleep(4)
            await browser.async_cancel()
            for stype, name in names:
                if not any(k in name.upper() for k in ("BROTHER", "PT-", "PT_", "QL-")):
                    continue
                info = AsyncServiceInfo(stype, name)
                if await info.async_request(aiozc.zeroconf, 2000):
                    addrs = info.parsed_addresses()
                    if addrs:
                        key = f"tcp:{addrs[0]}:9100"
                        out.setdefault(key, f"{name.split('.')[0]} ({addrs[0]}, WLAN)")
                        if not _is_ptouch(name):
                            self._unsuitable.add(key)
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("mDNS-Suche nicht moeglich: %s", err)
        return out

    # 1c) Auf gut Glueck: Netzwerk, USB, schon in Home Assistant
    # 1b) USB am Home-Assistant-Server
    async def async_step_usb(self, user_input=None):
        from .transport import usb_candidates, usb_product
        self._unsuitable = set()
        found = {}
        for k in usb_candidates():
            prod = usb_product(k)
            found[k] = f"{prod} (USB {k[4:]})" if prod else f"USB {k[4:]}"
        return await self._pick("usb", found, user_input)

    # 1c) USB am Webbrowser: kein Test von hier aus, gedruckt wird ueber die P-Toucher-Seite
    async def async_step_browser(self, user_input=None):
        self._adapter = {"address": "", "hci": "", "path": ""}
        self._printer = {"address": "browser", "name": "P-Touch", "path": ""}
        return await self._printer_done()

    # 1d) WLAN / Netzwerk (Port 9100), auch Drucker, die schon in Home Assistant stecken
    async def async_step_network(self, user_input=None):
        self._unsuitable = set()
        found = self._ha_printers()
        for k, v in (await self._mdns_printers()).items():
            found.setdefault(k, v)
        return await self._pick("network", found, user_input)

    async def _pick(self, step_id: str, found: dict, user_input):
        """Gemeinsames Formular: gefundene Drucker auswaehlen oder Adresse eintragen."""
        errors = {}
        if user_input is not None and user_input.get("device") == "__rescan__":
            user_input = None
        if user_input is not None:
            target = user_input.get("device") or ""
            host = (user_input.get("host") or "").strip()
            if host:
                if step_id == "usb":
                    target = host if host.startswith("usb:") else f"usb:{host}"
                else:
                    target = host if host.startswith("tcp:") else f"tcp:{host}" + ("" if ":" in host else ":9100")
            if target and target in self._unsuitable:
                errors["base"] = "unsuitable"
            elif target:
                self._adapter = {"address": "", "hci": "", "path": ""}
                nm = found.get(target, "P-Touch").split(" (")[0]
                self._printer = {"address": target, "name": "P-Touch" if nm.startswith("USB ") else nm, "path": ""}
                return await self.async_step_check()
        T = TXT[_lg(self.hass, self._lang)]
        opts = [selector.SelectOptionDict(value=k, label=v + (f" – {T['unsuit']}" if k in self._unsuitable else ""))
                for k, v in found.items()]
        opts.append(selector.SelectOptionDict(value="__rescan__", label=T["rescan"]))
        schema = {
            vol.Optional("device"): selector.SelectSelector(selector.SelectSelectorConfig(
                options=opts, mode=selector.SelectSelectorMode.LIST)),
            vol.Optional("host"): str,
        }
        return self.async_show_form(step_id=step_id, data_schema=vol.Schema(schema), errors=errors,
                                    description_placeholders=_steptext(_lg(self.hass, self._lang), step_id, count=len(found)))

    # 1) Adapter waehlen
    async def async_step_adapter(self, user_input=None):
        errors = {}
        try:
            self._adapters = await bt.list_adapters()
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Bluetooth-Adapter nicht lesbar: %s", err)
            return await self.async_step_manual()
        if not self._adapters:
            return self.async_abort(reason="no_adapter", description_placeholders=_steptext(_lg(self.hass, self._lang), "_abort"))
        used = self._ha_used_adapters()
        if user_input is not None:
            self._adapter = next(a for a in self._adapters if a["path"] == user_input["adapter"])
            if (self._adapter["address"] or "").upper() not in used:
                # BLE ist dort aus: nichts wird abgeschaltet, keine Rueckfrage noetig
                return await self.async_step_pair()
            return await self.async_step_confirm_adapter()
        T = TXT[_lg(self.hass, self._lang)]
        titles = {}
        for e in self.hass.config_entries.async_entries("bluetooth"):
            if e.unique_id:
                t = (e.title or "").replace(f"({e.unique_id})", "").strip()
                titles[e.unique_id.upper()] = t
        usage = self._adapter_usage()
        rx = self._adapter_rx()
        general = self._bt_integrations()
        ble = [a for a in self._adapters if (a["address"] or "").upper() in used]
        ranked = []
        for a in self._adapters:
            mac = (a["address"] or "").upper()
            label = f'{a["hci"]} – {titles.get(mac) or a["name"] or T["adapter"]} ({a["address"]})'
            if mac not in used:
                rank, label = 0, label + f' · {T["free"]}'
            else:
                users = usage.get(mac) or []
                n = rx.get(mac, 0)
                if users:
                    rank, label = 3, label + f' · {T["ble"]}: ' + ", ".join(users) + f' – {T["inuse"]}, {T["notrec"]}'
                elif n:
                    via = T["via"].format(who=", ".join(general)) if general else ""
                    rank, label = 2, label + " · " + T["ble_rx"].format(n=n, via=via)
                else:
                    rank, label = 1, label + f' · {T["ble_none"]}'
            ranked.append((rank, a["hci"], selector.SelectOptionDict(value=a["path"], label=label)))
        options = [o for _, _, o in sorted(ranked, key=lambda r: (r[0], r[1]))]
        hint = (
            T["hint"]
            if len(ble) >= 2 else ""
        )
        return self.async_show_form(
            step_id="adapter",
            data_schema=vol.Schema({vol.Required("adapter"): selector.SelectSelector(
                selector.SelectSelectorConfig(options=options, mode=selector.SelectSelectorMode.LIST))}),
            description_placeholders=_steptext(_lg(self.hass, self._lang), "adapter", hint=hint),
            errors=errors,
        )

    def _adapter_usage(self) -> dict[str, list[str]]:
        """Adapter-MAC -> Integrationen, deren BLE-Geraete gerade darueber empfangen werden."""
        out: dict[str, set] = {}
        try:
            from homeassistant.components import bluetooth
            from homeassistant.helpers import device_registry as dr
            from homeassistant.loader import async_get_loaded_integration
            reg = dr.async_get(self.hass)
            for info in bluetooth.async_discovered_service_info(self.hass, connectable=False):
                src = (info.source or "").upper()
                devs = reg.async_get_devices(connections={(dr.CONNECTION_BLUETOOTH, info.address)})
                for eid in {e for d in devs for e in _dev_entry_ids(d)}:
                    entry = self.hass.config_entries.async_get_entry(eid)
                    if not entry or entry.domain == "bluetooth":
                        continue
                    try:
                        name = async_get_loaded_integration(self.hass, entry.domain).name
                    except Exception:  # noqa: BLE001
                        name = entry.domain
                    out.setdefault(src, set()).add(name)
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Adapter-Nutzung nicht ermittelbar: %s", err)
        return {k: sorted(v) for k, v in out.items()}

    def _adapter_rx(self) -> dict[str, int]:
        """Adapter-MAC -> Zahl der BLE-Geraete, die er gerade empfaengt."""
        out: dict[str, int] = {}
        try:
            from homeassistant.components import bluetooth
            for info in bluetooth.async_discovered_service_info(self.hass, connectable=False):
                src = (info.source or "").upper()
                out[src] = out.get(src, 0) + 1
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Empfang je Adapter nicht ermittelbar: %s", err)
        return out

    def _bt_integrations(self) -> list[str]:
        """Eingerichtete Integrationen, die Bluetooth allgemein nutzen (z. B. Bermuda)."""
        names = set()
        try:
            from homeassistant.loader import async_get_loaded_integration
            for e in self.hass.config_entries.async_entries():
                if e.domain in ("bluetooth", DOMAIN) or e.disabled_by is not None:
                    continue
                try:
                    integ = async_get_loaded_integration(self.hass, e.domain)
                except Exception:  # noqa: BLE001
                    continue
                deps = set(integ.dependencies or []) | set(getattr(integ, "after_dependencies", None) or [])
                if deps & {"bluetooth", "bluetooth_adapters"}:
                    names.add(integ.name)
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Bluetooth-Integrationen nicht ermittelbar: %s", err)
        return sorted(names)

    def _ha_used_adapters(self) -> dict[str, str]:
        """Adresse -> Config-Entry-ID der Adapter, die HA fuer Bluetooth (BLE) nutzt."""
        used = {}
        for e in self.hass.config_entries.async_entries("bluetooth"):
            if e.disabled_by is None and e.unique_id:
                used[e.unique_id.upper()] = e.entry_id
        return used

    # 1b) Hinweis Bluetooth Classic + ausdrueckliche Zustimmung
    async def async_step_confirm_adapter(self, user_input=None):
        used = self._ha_used_adapters()
        in_use = self._adapter["address"].upper() in used
        T = TXT[_lg(self.hass, self._lang)]
        users = self._adapter_usage().get(self._adapter["address"].upper(), [])
        if user_input is not None:
            if not user_input.get("accept"):
                return self.async_abort(reason="declined", description_placeholders=_steptext(_lg(self.hass, self._lang), "_abort"))
            if in_use:
                await self.hass.config_entries.async_set_disabled_by(
                    used[self._adapter["address"].upper()],
                    config_entries.ConfigEntryDisabler.USER,
                )
            return await self.async_step_pair()
        if in_use and not users:
            n = self._adapter_rx().get(self._adapter["address"].upper(), 0)
            general = self._bt_integrations()
            if n and general:
                users = general
        extra = (
            (T["used"] + (f" ({', '.join(users)})" if users else "") + T["off"])
            if in_use
            else T["unused"]
        )
        return self.async_show_form(
            step_id="confirm_adapter",
            data_schema=vol.Schema({vol.Required("accept", default=False): bool}),
            description_placeholders=_steptext(_lg(self.hass, self._lang), "confirm_adapter",
                adapter=f'{self._adapter["hci"]} ({self._adapter["address"]})', extra=extra),
        )

    # 2) Anleitung + Suche
    async def async_step_pair(self, user_input=None):
        errors = {}
        if user_input is not None:
            try:
                self._printers = await bt.scan_printers(self._adapter["path"])
            except Exception as err:  # noqa: BLE001
                _LOGGER.warning("Suche fehlgeschlagen: %s", err)
                errors["base"] = "scan_failed"
            else:
                if len(self._printers) == 1:
                    return await self._auto_pair(self._printers[0])
                if self._printers:
                    return await self.async_step_select_printer()
                return await self.async_step_not_found()
        else:
            try:
                known = await bt.known_printers(self._adapter["path"])
            except Exception:  # noqa: BLE001
                known = []
            paired = [p for p in known if p["paired"]]
            if len(paired) == 1:
                # Schon gekoppelt: nur noch vertrauen und direkt pruefen
                self._printers = known
                return await self._auto_pair(paired[0])
            if paired:
                self._printers = known
                return await self.async_step_select_printer()
        return self.async_show_form(
            step_id="pair",
            data_schema=vol.Schema({}),
            errors=errors,
            description_placeholders=_steptext(_lg(self.hass, self._lang), "pair", adapter=f'{self._adapter["hci"]} ({self._adapter["address"]})'),
        )

    async def _auto_pair(self, p):
        """Genau ein Drucker: gekoppelt -> weiter, sonst automatisch koppeln."""
        self._printer = p
        try:
            await bt.pair(p["path"])
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Automatische Kopplung fehlgeschlagen: %s", err)
            return await self.async_step_select_printer()
        return await self.async_step_check()

    # 2b) Nichts gefunden: erneut suchen oder abbrechen
    async def async_step_not_found(self, user_input=None):
        return self.async_show_menu(step_id="not_found", menu_options=["pair", "cancel_setup"], description_placeholders=_steptext(_lg(self.hass, self._lang), "not_found"))

    async def async_step_cancel_setup(self, user_input=None):
        return self.async_abort(reason="cancelled", description_placeholders=_steptext(_lg(self.hass, self._lang), "_abort"))

    # 3) Drucker waehlen, koppeln
    async def async_step_select_printer(self, user_input=None):
        errors = {}
        if user_input is not None:
            if user_input["printer"] == "__rescan__":
                return await self.async_step_pair({})
            self._printer = next(p for p in self._printers if p["path"] == user_input["printer"])
            try:
                await bt.pair(self._printer["path"])
            except Exception as err:  # noqa: BLE001
                _LOGGER.warning("Kopplung fehlgeschlagen: %s", err)
                errors["base"] = "pair_failed"
            else:
                return await self.async_step_check()
        T = TXT[_lg(self.hass, self._lang)]

        def _lbl(p):
            m = models.match(p["name"])
            st = T["m_" + models.MODELS[m]["status"]] if m else T["m_unknown"]
            return f'{p["name"]} ({p["address"]}) – {T["paired"] if p["paired"] else T["unpaired"]} – {st}'

        options = [selector.SelectOptionDict(value=p["path"], label=_lbl(p)) for p in self._printers]
        options.append(selector.SelectOptionDict(value="__rescan__", label=T["rescan"]))
        return self.async_show_form(
            step_id="select_printer",
            data_schema=vol.Schema({vol.Required("printer"): selector.SelectSelector(
                selector.SelectSelectorConfig(options=options, mode=selector.SelectSelectorMode.LIST))}),
            errors=errors,
            description_placeholders=_steptext(_lg(self.hass, self._lang), "select_printer"),
        )

    # 4) Verbindung pruefen
    async def async_step_check(self, user_input=None):
        errors = {}
        if user_input is not None and user_input.get("skip"):
            return await self._printer_done()
        try:
            st = await self.hass.async_add_executor_job(
                query_status, self._printer["address"], self._adapter["address"]
            )
        except (PrinterError, OSError) as err:
            # "Gekoppelt" passt nur zu Bluetooth; USB/Netzwerk bekommen einen eigenen Hinweis
            addr = str(self._printer.get("address") or "")
            errors["base"] = "cannot_reach" if addr.startswith(("usb:", "tcp:")) else "cannot_connect"
            self._status_text = str(err)
        else:
            T = TXT[_lg(self.hass, self._lang)]
            extra = (T["note"] + ", ".join(st["errors"])) if st["errors"] else ""
            self._status_text = T["ok"].format(w=st["width_mm"]) + extra
            if user_input is not None:
                return await self._printer_done()
        return self.async_show_form(
            step_id="check",
            # "Trotzdem weiter" nur anbieten, wenn der Drucker nicht erreicht wurde
            data_schema=vol.Schema({vol.Optional("skip", default=False): bool} if errors else {}),
            errors=errors,
            description_placeholders=_steptext(_lg(self.hass, self._lang), "check", status=self._status_text, printer=self._printer["name"]),
        )

    # Ersatz, falls D-Bus nicht erreichbar
    async def async_step_manual(self, user_input=None):
        if user_input is not None:
            self._adapter = {"address": user_input[CONF_ADAPTER], "hci": "", "path": ""}
            self._printer = {"address": user_input[CONF_PRINTER_MAC], "name": "P-Touch", "path": ""}
            return await self.async_step_check()
        return self.async_show_form(
            step_id="manual",
            data_schema=vol.Schema({
                vol.Required(CONF_ADAPTER): str,
                vol.Required(CONF_PRINTER_MAC): str,
            }),
            description_placeholders=_steptext(_lg(self.hass, self._lang), "manual"),
        )

    async def _printer_done(self):
        """Drucker gefunden: in der Ersteinrichtung weiter zu den Einstellungen."""
        return await self.async_step_settings()

    def _printer_sub(self) -> dict:
        from . import printer_title
        mac = self._printer["address"]
        entry = self._get_entry() if isinstance(self, config_entries.ConfigSubentryFlow) else None
        taken = [s.title for s in entry.subentries.values()] if entry else []
        return {"mac": mac, "adapter": (self._adapter or {}).get("address", ""),
                "name": printer_title(self._printer.get("name"), mac, taken)}

    # 5) Meldungen, QR-Adresse, Felder
    async def async_step_settings(self, user_input=None):
        if user_input is not None:
            sub = self._printer_sub()
            return self.async_create_entry(
                title="P-Toucher",
                data={},
                options={"language": self._lang, **user_input},
                subentries=[{"data": sub, "subentry_type": SUBENTRY_PRINTER,
                             "title": sub["name"], "unique_id": sub["mac"]}],
            )
        ph = _steptext(_lg(self.hass, self._lang), "settings")
        if (self._printer or {}).get("address") == "browser":
            ph["_d"] = "**" + TXT[_lg(self.hass, self._lang)]["br_hint"] + "**\n\n" + ph["_d"]
        return self.async_show_form(step_id="settings", data_schema=_settings_schema(self.hass, {}, _lg(self.hass, self._lang)),
                                    description_placeholders=ph)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return PtouchOptionsFlow()

    @classmethod
    @callback
    def async_get_supported_subentry_types(cls, config_entry):
        return {SUBENTRY_PRINTER: PrinterSubentryFlow}


class PrinterSubentryFlow(config_entries.ConfigSubentryFlow):
    """Weiteren Drucker einrichten: dieselben Schritte wie bei der Ersteinrichtung."""

    def __init__(self) -> None:
        PtouchConfigFlow.__init__(self)

    async def async_step_user(self, user_input=None):
        self._lang = self._get_entry().options.get("language") or "auto"
        return await self.async_step_source()

    async def _printer_done(self):
        sub = self._printer_sub()
        entry = self._get_entry()
        if any(s.unique_id == sub["mac"] for s in entry.subentries.values()):
            return self.async_abort(reason="already_configured",
                                    description_placeholders=_steptext(_lg(self.hass, self._lang), "_abort"))
        return self.async_create_entry(title=sub["name"], data=sub, unique_id=sub["mac"])


for _n, _f in list(PtouchConfigFlow.__dict__.items()):
    # Suche, Kopplung und Pruefung des Druckers aus der Ersteinrichtung uebernehmen
    if callable(_f) and _n not in ("__init__", "async_step_user", "async_step_settings", "_printer_done",
                                   "async_get_options_flow", "async_get_supported_subentry_types") \
            and not _n.startswith("__"):
        setattr(PrinterSubentryFlow, _n, _f)


class PtouchOptionsFlow(config_entries.OptionsFlow):
    async def async_step_init(self, user_input=None):
        cur = {**DEFAULTS, **self.config_entry.options}
        if user_input is not None:
            return self.async_create_entry(data={**cur, **user_input})
        schema = _settings_schema(self.hass, cur, _lg(self.hass, cur.get("language")))
        lab = _LABELS.get(_lg(self.hass, cur.get("language")), _LABELS["en"])
        return self.async_show_form(step_id="init", data_schema=schema,
                                    description_placeholders={**lab.get("_common", {}), **lab.get("init", {})})
