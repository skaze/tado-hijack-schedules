"""Websocket API used by the schedule card."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .const import DOMAIN, SIGNAL_STATUS, presets_from_options
from .model import (
    DAYS,
    LAYOUTS,
    ScheduleError,
    best_timetable,
    week_from_json,
    week_to_json,
)

if TYPE_CHECKING:
    from . import ScheduleManager
    from .sync import ZoneSync


def _manager(hass: HomeAssistant) -> ScheduleManager | None:
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    return entries[0].runtime_data if entries else None


def zone_payload(hass: HomeAssistant, sync: ZoneSync) -> dict[str, Any]:
    """Everything the card needs for one zone."""
    climate = hass.states.get(sync.zone.climate)
    attrs = climate.attributes if climate else {}
    tado, timetable = sync.tado_state()
    error = None
    try:
        helper = sync.helper_week()
    except ScheduleError as err:
        helper, error = None, str(err)
    away_state = hass.states.get(sync.zone.away) if sync.zone.away else None
    try:
        away = float(away_state.state) if away_state else None
    except ValueError:
        away = None  # unavailable / unknown
    shown = helper or tado
    early_state = (
        hass.states.get(sync.zone.early_start) if sync.zone.early_start else None
    )
    return {
        "climate": sync.zone.climate,
        "name": sync.friendly_name,
        "zone_id": sync.zone.zone_id,
        "helper": sync.helper_entity_id(),
        "calendar": sync.zone.calendar,
        "status": sync.status,
        "message": error or sync.message,
        "last_push": sync.last_push.isoformat() if sync.last_push else None,
        "last_pull": sync.last_pull.isoformat() if sync.last_pull else None,
        "timetable": timetable,
        "week": week_to_json(helper) if helper else None,
        "tado_week": week_to_json(tado) if tado else None,
        "current_temperature": attrs.get("current_temperature"),
        "target_temperature": attrs.get("temperature"),
        "hvac_action": attrs.get("hvac_action"),
        "min_temp": attrs.get("min_temp", 5),
        "max_temp": attrs.get("max_temp", 25),
        "step": attrs.get("target_temp_step", 0.5),
        # Editing layout: saved choice, else the simplest one the week fits.
        "layout": sync.layout or (best_timetable(shown) if shown else "seven_day"),
        "layout_saved": sync.layout is not None,
        "heating_power": sync.zone.heating_power,
        "away_entity": sync.zone.away,
        "away_temperature": away,
        # Early Start: Tado's switch, plus what the integration has learned.
        "early_start": None
        if not sync.zone.early_start
        else {
            "entity": sync.zone.early_start,
            "on": early_state.state == "on"
            if early_state and early_state.state in ("on", "off")
            else None,
            "rate": sync.early.rate,
            "samples": sync.early.samples,
            "observed": sync.early.observed,
        },
    }


def _payload(hass: HomeAssistant) -> dict[str, Any]:
    """Zones plus the temperature presets the card offers."""
    manager = _manager(hass)
    options = dict(manager.entry.options) if manager else {}
    return {"zones": _all_zones(hass), "presets": presets_from_options(options)}


def _all_zones(hass: HomeAssistant) -> list[dict[str, Any]]:
    manager = _manager(hass)
    if manager is None:
        return []
    return [zone_payload(hass, sync) for sync in manager.syncs.values()]


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/zones"})
@callback
def ws_zones(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return every managed zone."""
    connection.send_result(msg["id"], _payload(hass))


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def ws_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Send the zones now and again whenever a zone's sync status changes."""

    @callback
    def _send(_climate: str | None = None) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], _payload(hass)))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(
        hass, SIGNAL_STATUS, _send
    )
    connection.send_result(msg["id"])
    _send()


_BLOCK = vol.All(
    [vol.Any(int, float, None)],
    vol.Length(min=3, max=3),
)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/save",
        vol.Required("climate"): str,
        vol.Optional("week"): {vol.Required(day): [_BLOCK] for day in DAYS},
        vol.Optional("layout"): vol.In(LAYOUTS),
        vol.Optional("away_temperature"): vol.All(
            vol.Coerce(float), vol.Range(min=0, max=30)
        ),
        vol.Optional("early_start"): bool,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Save a zone's layout, away temperature and/or week.

    The week goes to the helper (which then syncs to Tado); the away
    temperature goes straight to Hijack's number entity.
    """
    manager = _manager(hass)
    if manager is None:
        connection.send_error(
            msg["id"], "not_loaded", "Tado Hijack Schedules is not loaded"
        )
        return
    climate = msg["climate"]
    try:
        week = week_from_json(msg["week"]) if "week" in msg else None
        if "layout" in msg:
            manager.async_set_layout(climate, msg["layout"])
        if "away_temperature" in msg:
            await manager.async_set_away(climate, msg["away_temperature"])
        if "early_start" in msg:
            await manager.async_set_early_start(climate, msg["early_start"])
        if week is not None:
            await manager.async_save_week(climate, week)
    except ScheduleError as err:
        connection.send_error(msg["id"], "invalid_schedule", str(err))
        return
    connection.send_result(msg["id"], {"ok": True})


@callback
def async_register_websocket(hass: HomeAssistant) -> None:
    """Register the commands."""
    websocket_api.async_register_command(hass, ws_zones)
    websocket_api.async_register_command(hass, ws_subscribe)
    websocket_api.async_register_command(hass, ws_save)
