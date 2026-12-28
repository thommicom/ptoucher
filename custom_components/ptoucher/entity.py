"""Gemeinsame Basis der Entitaeten."""
from __future__ import annotations

from homeassistant.core import callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity import Entity

from .const import CONF_PRINTER_MAC, CONF_PRINTER_NAME, DOMAIN, SIGNAL_UPDATE


class PtouchEntity(Entity):
    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, entry, key: str) -> None:
        self._entry = entry
        self._attr_unique_id = f"{entry.entry_id}_{key}"
        opts = entry.options
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=opts.get(CONF_PRINTER_NAME) or entry.title or "P-Touch",
            manufacturer="Brother",
            model=opts.get(CONF_PRINTER_NAME) or "P-Touch",
            connections={("bluetooth", opts.get(CONF_PRINTER_MAC, ""))}
            if opts.get(CONF_PRINTER_MAC) and not str(opts.get(CONF_PRINTER_MAC)).startswith(("usb:", "tcp:", "browser"))
            else set(),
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
