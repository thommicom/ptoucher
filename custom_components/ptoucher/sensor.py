"""Sensoren: Druckerstatus, Band, Warteschlange, letzter Druck."""
from __future__ import annotations

from datetime import datetime, timezone

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.const import EntityCategory, UnitOfLength

from .entity import PtouchEntity


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([
        StatusSensor(entry), TapeSensor(entry), QueueSensor(entry), LastPrintSensor(entry),
    ])


class StatusSensor(PtouchEntity, SensorEntity):
    _attr_translation_key = "status"
    _attr_icon = "mdi:printer"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = ["ready", "error", "unknown"]

    def __init__(self, entry) -> None:
        super().__init__(entry, "status")

    @property
    def native_value(self):
        ok = self.mgr.printer_state.get("ok")
        return "ready" if ok is True else ("error" if ok is False else "unknown")

    @property
    def extra_state_attributes(self):
        st = self.mgr.printer_state
        at = st.get("at")
        return {
            "meldung": st.get("text"),
            "geprueft": datetime.fromtimestamp(at, timezone.utc).isoformat() if at else None,
        }


class TapeSensor(PtouchEntity, SensorEntity):
    _attr_translation_key = "tape"
    _attr_icon = "mdi:tape-measure"
    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_native_unit_of_measurement = UnitOfLength.MILLIMETERS

    def __init__(self, entry) -> None:
        super().__init__(entry, "tape")

    @property
    def native_value(self):
        return self.mgr.printer_state.get("width_mm")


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
