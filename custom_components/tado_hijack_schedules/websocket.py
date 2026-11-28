"""Websocket API used by the schedule card."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .const import DOMAIN, SIGNAL_STATUS
from .model import DAYS, ScheduleError, week_from_json, week_to_json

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
    }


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
    connection.send_result(msg["id"], {"zones": _all_zones(hass)})


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def ws_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Send the zones now and again whenever a zone's sync status changes."""

    @callback
    def _send(_climate: str | None = None) -> None:
        connection.send_message(
            websocket_api.event_message(msg["id"], {"zones": _all_zones(hass)})
        )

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
        vol.Required("week"): {vol.Required(day): [_BLOCK] for day in DAYS},
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Save a zone's week to its helper (which then syncs to Tado)."""
    manager = _manager(hass)
    if manager is None:
        connection.send_error(
            msg["id"], "not_loaded", "Tado Hijack Schedules is not loaded"
        )
        return
    try:
        week = week_from_json(msg["week"])
        await manager.async_save_week(msg["climate"], week)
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
