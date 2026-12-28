"""Knoepfe: letztes Geraet drucken, Status pruefen, Testlabel."""
from __future__ import annotations

from homeassistant.components.button import ButtonEntity
from homeassistant.core import callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .const import SIGNAL_LAST_DEVICE
from .entity import PtouchEntity


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([LastDeviceButton(entry), CheckButton(entry), TestButton(entry)])


class LastDeviceButton(PtouchEntity, ButtonEntity):
    _attr_translation_key = "print_last"
    _attr_icon = "mdi:label-outline"

    def __init__(self, entry) -> None:
        super().__init__(entry, "print_last")
        self._last = None

    @property
    def extra_state_attributes(self):
        return {"letztes_geraet": self._last}

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(
            async_dispatcher_connect(self.hass, SIGNAL_LAST_DEVICE, self._update)
        )

    @callback
    def _update(self, name) -> None:
        self._last = name
        self.async_write_ha_state()

    async def async_press(self) -> None:
        await self.mgr.print_last()


class CheckButton(PtouchEntity, ButtonEntity):
    _attr_translation_key = "check"
    _attr_icon = "mdi:printer-search"

    def __init__(self, entry) -> None:
        super().__init__(entry, "check")

    async def async_press(self) -> None:
        await self.mgr.check_printer()


class TestButton(PtouchEntity, ButtonEntity):
    _attr_translation_key = "test"
    _attr_icon = "mdi:printer-check"

    def __init__(self, entry) -> None:
        super().__init__(entry, "test")

    async def async_press(self) -> None:
        self.mgr.enqueue_test()
