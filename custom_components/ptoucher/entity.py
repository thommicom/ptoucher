"""Gemeinsame Basis der Entitaeten."""
from __future__ import annotations

from homeassistant.core import callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity import Entity

from . import msgs
from .const import DOMAIN, SIGNAL_UPDATE


class PtouchEntity(Entity):
    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, entry, key: str) -> None:
        self._entry = entry
        self._attr_unique_id = f"{entry.entry_id}_{key}"
        # Gemeinsames Geraet fuer alle Drucker: Warteschlange, letzter Druck, Einstellungen
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name="P-Toucher",
            manufacturer="P-Toucher",
            model=msgs.t(msgs.lang_of(entry.runtime_data.hass, entry.runtime_data.setting("language")), "hub_model"),
        )

    @property
    def mgr(self):
        return self._entry.runtime_data

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(
            async_dispatcher_connect(self.hass, SIGNAL_UPDATE, self._refresh)
        )

    @callback
    def _refresh(self) -> None:
        self.async_write_ha_state()
