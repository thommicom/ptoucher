"""Zahlenwerte: Rand und Kopien."""
from __future__ import annotations

from homeassistant.components.number import NumberEntity, NumberMode
from homeassistant.const import EntityCategory, UnitOfLength

from .entity import PtouchEntity


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([
        PtouchNumber(entry, "margin_mm", "margin_mm", "mdi:arrow-expand-horizontal",
                     1.0, 30.0, 0.5, UnitOfLength.MILLIMETERS),
        PtouchNumber(entry, "trail_mm", "trail_mm", "mdi:arrow-collapse-right",
                     0.0, 30.0, 0.5, UnitOfLength.MILLIMETERS),
        PtouchNumber(entry, "copies", "copies", "mdi:content-copy",
                     1, 10, 1, None),
    ])


class PtouchNumber(PtouchEntity, NumberEntity):
    _attr_entity_category = EntityCategory.CONFIG
    _attr_mode = NumberMode.BOX

    def __init__(self, entry, key, name, icon, vmin, vmax, step, unit) -> None:
        super().__init__(entry, key)
        self._key = key
        self._attr_translation_key = name
        self._attr_icon = icon
        self._attr_native_min_value = vmin
        self._attr_native_max_value = vmax
        self._attr_native_step = step
        self._attr_native_unit_of_measurement = unit

    @property
    def native_value(self):
        return self.mgr.setting(self._key)

    async def async_set_native_value(self, value: float) -> None:
        if self._key == "copies":
            value = int(value)
        await self.mgr.set_option(self._key, value)
