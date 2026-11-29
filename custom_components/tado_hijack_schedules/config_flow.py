"""Config and options flow."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import selector

from .const import (
    CONF_CONFIRM_TIMEOUT,
    CONF_DEBOUNCE,
    CONF_TIMETABLE_MODE,
    CONF_ZONES,
    DEFAULT_CONFIRM_TIMEOUT,
    DEFAULT_DEBOUNCE,
    DEFAULT_PRESETS,
    DEFAULT_TIMETABLE_MODE,
    DOMAIN,
    HIJACK_DOMAIN,
    TIMETABLE_MODES,
    preset_keys,
)
from .zones import discover_zones


def _schema(hass: HomeAssistant, current: dict[str, Any], advanced: bool) -> vol.Schema:
    zones = discover_zones(hass)
    options = [
        selector.SelectOptionDict(
            value=climate,
            label=(
                hass.states.get(climate).attributes.get("friendly_name", climate)
                if hass.states.get(climate)
                else climate
            ),
        )
        for climate in zones
    ]
    fields: dict[Any, Any] = {
        vol.Required(
            CONF_ZONES, default=current.get(CONF_ZONES, [])
        ): selector.SelectSelector(
            selector.SelectSelectorConfig(options=options, multiple=True)
        ),
        vol.Required(
            CONF_TIMETABLE_MODE,
            default=current.get(CONF_TIMETABLE_MODE, DEFAULT_TIMETABLE_MODE),
        ): selector.SelectSelector(
            selector.SelectSelectorConfig(
                options=list(TIMETABLE_MODES), translation_key=CONF_TIMETABLE_MODE
            )
        ),
    }
    if advanced:
        fields[
            vol.Required(
                CONF_DEBOUNCE, default=current.get(CONF_DEBOUNCE, DEFAULT_DEBOUNCE)
            )
        ] = selector.NumberSelector(
            selector.NumberSelectorConfig(min=1, max=300, unit_of_measurement="s")
        )
        fields[
            vol.Required(
                CONF_CONFIRM_TIMEOUT,
                default=current.get(CONF_CONFIRM_TIMEOUT, DEFAULT_CONFIRM_TIMEOUT),
            )
        ] = selector.NumberSelector(
            selector.NumberSelectorConfig(min=15, max=900, unit_of_measurement="s")
        )
        # Card presets: a name and a temperature each (0 = off).
        for n, (name, temp) in enumerate(DEFAULT_PRESETS, start=1):
            name_key, temp_key = preset_keys(n)
            fields[vol.Required(name_key, default=current.get(name_key, name))] = (
                selector.TextSelector()
            )
            fields[vol.Required(temp_key, default=current.get(temp_key, temp))] = (
                selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=0,
                        max=25,
                        step=0.5,
                        unit_of_measurement="°C",
                        mode=selector.NumberSelectorMode.BOX,
                    )
                )
            )
    return vol.Schema(fields)


class TadoHijackSchedulesConfigFlow(ConfigFlow, domain=DOMAIN):
    """Set up the integration (one instance)."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Pick the zones to manage."""
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        if not self.hass.config_entries.async_loaded_entries(HIJACK_DOMAIN):
            return self.async_abort(reason="hijack_missing")
        if not discover_zones(self.hass):
            return self.async_abort(reason="no_zones")
        if user_input is not None:
            return self.async_create_entry(
                title="Heating schedules", data={}, options=user_input
            )
        return self.async_show_form(
            step_id="user", data_schema=_schema(self.hass, {}, False)
        )

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        """Options flow."""
        return TadoHijackSchedulesOptionsFlow()


class TadoHijackSchedulesOptionsFlow(OptionsFlow):
    """Change zones and sync settings."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Show the options."""
        if user_input is not None:
            return self.async_create_entry(data=user_input)
        return self.async_show_form(
            step_id="init",
            data_schema=_schema(self.hass, dict(self.config_entry.options), True),
        )
