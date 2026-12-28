"""Reparaturen: nach dem Loeschen der Integration die Bluetooth-Kopplung entfernen."""
from __future__ import annotations

import voluptuous as vol

from homeassistant import data_entry_flow
from homeassistant.components.repairs import RepairsFlow
from homeassistant.core import HomeAssistant

from . import bt


class RemovePairingFlow(RepairsFlow):
    def __init__(self, data: dict | None) -> None:
        self._data = data or {}

    async def async_step_init(self, user_input=None) -> data_entry_flow.FlowResult:
        return await self.async_step_confirm()

    async def async_step_confirm(self, user_input=None) -> data_entry_flow.FlowResult:
        mac = self._data.get("mac", "")
        if user_input is not None:
            try:
                await bt.remove_pairing(self._data.get("adapter", ""), mac)
            except Exception:  # noqa: BLE001
                return self.async_abort(reason="remove_failed")
            return self.async_create_entry(data={})
        return self.async_show_form(step_id="confirm", data_schema=vol.Schema({}),
                                    description_placeholders={"mac": mac})


async def async_create_fix_flow(hass: HomeAssistant, issue_id: str, data: dict | None) -> RepairsFlow:
    return RemovePairingFlow(data)
