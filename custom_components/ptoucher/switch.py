"""Schalter fuer Druck- und Integrationseinstellungen."""
from __future__ import annotations

from homeassistant.components.switch import SwitchEntity
from homeassistant.const import EntityCategory

from .const import DEFAULTS
from .entity import PtouchEntity

# key, Name, Icon, Feld in default_fields (None = eigene Option)
SWITCHES = [
    ("auto_cut", "auto_cut", "mdi:content-cut", None),
    ("half_cut", "half_cut", "mdi:scissors-cutting", None),
    ("chain", "chain", "mdi:link-variant", None),
    ("ask_on_new", "ask_on_new", "mdi:bell-ring-outline", None),
    ("show_sidebar", "show_sidebar", "mdi:dock-left", None),
    ("field_name", "field_name", "mdi:format-text", "name"),
    ("field_entity", "field_entity", "mdi:identifier", "entity"),
    ("field_area", "field_area", "mdi:map-marker-outline", "area"),
    ("field_integration", "field_integration", "mdi:puzzle-outline", "integration"),
    ("field_app", "field_app", "mdi:apps", "app"),
    ("field_qr", "field_qr", "mdi:qrcode", "qr"),
]


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities(PtouchSwitch(entry, *s) for s in SWITCHES)


class PtouchSwitch(PtouchEntity, SwitchEntity):
    _attr_entity_category = EntityCategory.CONFIG

    def __init__(self, entry, key, name, icon, field) -> None:
        super().__init__(entry, key)
        self._key = key
        self._field = field
        self._attr_translation_key = name
        self._attr_icon = icon

    @property
    def is_on(self) -> bool:
        if self._field:
            return self._field in (self.mgr.setting("default_fields") or [])
        return bool(self.mgr.setting(self._key))

    async def _set(self, on: bool) -> None:
        if self._field:
            fields = list(self.mgr.setting("default_fields") or DEFAULTS["default_fields"])
            if on and self._field not in fields:
                fields.append(self._field)
            if not on and self._field in fields:
                fields.remove(self._field)
            order = ["name", "entity", "area", "integration", "app", "qr"]
            await self.mgr.set_option("default_fields", [f for f in order if f in fields])
        else:
            await self.mgr.set_option(self._key, on)

    async def async_turn_on(self, **kwargs) -> None:
        await self._set(True)

    async def async_turn_off(self, **kwargs) -> None:
        await self._set(False)
