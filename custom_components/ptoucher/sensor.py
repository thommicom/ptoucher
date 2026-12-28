"""Sensoren: Druckerstatus, Band, Warteschlange, letzter Druck."""
from __future__ import annotations

from datetime import datetime, timezone

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.const import EntityCategory, UnitOfLength

from homeassistant.helpers.device_registry import DeviceInfo

from .const import DOMAIN
from .entity import PtouchEntity


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([
        StatusSensor(entry), TapeSensor(entry), QueueSensor(entry), LastPrintSensor(entry),
    ])
    mgr = entry.runtime_data
    printers = mgr.printers()
    if len(printers) > 1:
        # mehrere Drucker: jeder bekommt ein eigenes Geraet mit Status und Bandbreite
        for p in printers:
            async_add_entities([StatusSensor(entry, p), TapeSensor(entry, p)], config_subentry_id=p["id"])


class _PerPrinter:
    """Mischklasse: ohne Drucker der Standarddrucker, sonst der genannte Drucker."""

    def _setup_printer(self, entry, key: str, p: dict | None) -> None:
        self._pid = p["id"] if p else None
        if p:
            self._attr_unique_id = f"{entry.entry_id}_{p['id']}_{key}"
            self._attr_device_info = DeviceInfo(
                identifiers={(DOMAIN, f"{entry.entry_id}_{p['id']}")},
                name=p["name"], manufacturer="Brother", model="P-Touch",
                connections={("bluetooth", p["mac"])} if p["kind"] == "bt" and p["mac"] else set(),
            )

    @property
    def _st(self) -> dict:
        return self.mgr.state(self._pid) if self._pid else self.mgr.printer_state


class StatusSensor(_PerPrinter, PtouchEntity, SensorEntity):
    _attr_translation_key = "status"
    _attr_icon = "mdi:printer"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = ["ready", "error", "unknown"]

    def __init__(self, entry, p: dict | None = None) -> None:
        super().__init__(entry, "status")
        self._setup_printer(entry, "status", p)

    @property
    def native_value(self):
        ok = self._st.get("ok")
        return "ready" if ok is True else ("error" if ok is False else "unknown")

    @property
    def extra_state_attributes(self):
        st = self._st
        at = st.get("at")
        return {
            "meldung": st.get("text"),
            "geprueft": datetime.fromtimestamp(at, timezone.utc).isoformat() if at else None,
        }


class TapeSensor(_PerPrinter, PtouchEntity, SensorEntity):
    _attr_translation_key = "tape"
    _attr_icon = "mdi:tape-measure"
    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_native_unit_of_measurement = UnitOfLength.MILLIMETERS

    def __init__(self, entry, p: dict | None = None) -> None:
        super().__init__(entry, "tape")
        self._setup_printer(entry, "tape", p)

    @property
    def native_value(self):
        return self._st.get("width_mm")


class QueueSensor(PtouchEntity, SensorEntity):
    _attr_translation_key = "queue"
    _attr_icon = "mdi:tray-full"

    def __init__(self, entry) -> None:
        super().__init__(entry, "queue")

    @property
    def native_value(self):
        return sum(1 for j in self.mgr.queue if j["status"] in ("wartet", "druckt", "Fehler"))


class LastPrintSensor(PtouchEntity, SensorEntity):
    _attr_translation_key = "last_print"
    _attr_device_class = SensorDeviceClass.TIMESTAMP

    def __init__(self, entry) -> None:
        super().__init__(entry, "last_print")

    @property
    def native_value(self):
        done = [j.get("done") for j in self.mgr.queue if j.get("done")]
        return datetime.fromtimestamp(max(done), timezone.utc) if done else None
