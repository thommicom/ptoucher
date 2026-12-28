"""Auswahl der Schriftart auf der Geraeteseite."""
from __future__ import annotations

from homeassistant.components.select import SelectEntity
from homeassistant.const import EntityCategory

from .const import DEFAULT_FONT, FONTS, LANGUAGES, ORIENTATIONS
from .entity import PtouchEntity


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([PtouchFontSelect(entry), PtouchOrientSelect(entry), PtouchLangSelect(entry)])


class PtouchFontSelect(PtouchEntity, SelectEntity):
    _attr_entity_category = EntityCategory.CONFIG
    _attr_translation_key = "font"
    _attr_icon = "mdi:format-font"

    def __init__(self, entry) -> None:
        super().__init__(entry, "font")

    def _fonts(self) -> list[dict]:
        from . import font_list
        return font_list(self.mgr)

    @property
    def options(self) -> list[str]:
        return [f["label"] for f in self._fonts()]

    @property
    def current_option(self) -> str:
        fid = self.mgr.setting("font") or DEFAULT_FONT
        return next((f["label"] for f in self._fonts() if f["id"] == fid), FONTS[DEFAULT_FONT][0])

    async def async_select_option(self, option: str) -> None:
        for f in self._fonts():
            if f["label"] == option:
                await self.mgr.set_option("font", f["id"])
                return


class PtouchOrientSelect(PtouchEntity, SelectEntity):
    _attr_entity_category = EntityCategory.CONFIG
    _attr_translation_key = "orientation"
    _attr_icon = "mdi:rotate-right-variant"

    def __init__(self, entry) -> None:
        super().__init__(entry, "orientation")
        self._attr_options = list(ORIENTATIONS)

    @property
    def current_option(self) -> str:
        return self.mgr.setting("orientation") or "horizontal"

    async def async_select_option(self, option: str) -> None:
        if option in ORIENTATIONS:
            await self.mgr.set_option("orientation", option)


class PtouchLangSelect(PtouchEntity, SelectEntity):
    _attr_entity_category = EntityCategory.CONFIG
    _attr_translation_key = "language"
    _attr_icon = "mdi:translate"

    def __init__(self, entry) -> None:
        super().__init__(entry, "language")
        self._attr_options = ["auto", *LANGUAGES]

    @property
    def current_option(self) -> str:
        return self.mgr.setting("language") or "auto"

    async def async_select_option(self, option: str) -> None:
        if option in self._attr_options:
            await self.mgr.set_option("language", option)
