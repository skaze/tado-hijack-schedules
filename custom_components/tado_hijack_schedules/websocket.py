"""Websocket API used by the schedule card."""

from __future__ import annotations

from collections.abc import Awaitable, Callable
from functools import wraps
from typing import TYPE_CHECKING, Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv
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
from .profiles import NORMAL, ScheduleBook
from .zones import find_presence

if TYPE_CHECKING:
    from . import ScheduleManager
    from .switcher import Switcher
    from .sync import ZoneSync


def _manager(hass: HomeAssistant) -> ScheduleManager | None:
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    return entries[0].runtime_data if entries else None


def zone_payload(
    hass: HomeAssistant, sync: ZoneSync, book: ScheduleBook
) -> dict[str, Any]:
    """Everything the card needs for one zone."""
    climate_id = sync.zone.climate
    climate = hass.states.get(climate_id)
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
        # The schedule the room is on, and its week in every schedule. In an
        # alternative, null means As Normal.
        "schedule": book.running(climate_id),
        "schedules": {
            sid: week_to_json(own)
            if (own := weeks.get(climate_id)) is not None
            else None
            for sid, weeks in ((NORMAL, book.normal), *book.rooms.items())
        },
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
    """Zones, the house's schedules and the temperature presets the card offers."""
    manager = _manager(hass)
    options = dict(manager.entry.options) if manager else {}
    return {
        "zones": _all_zones(hass),
        "presets": presets_from_options(options),
        "schedules": manager.schedules.payload() if manager else None,
        "presence": find_presence(hass),
    }


def _all_zones(hass: HomeAssistant) -> list[dict[str, Any]]:
    manager = _manager(hass)
    if manager is None:
        return []
    book = manager.schedules.book
    return [zone_payload(hass, sync, book) for sync in manager.syncs.values()]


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
        # Which schedule the week is for; left out, the one the room is on.
        vol.Optional("schedule"): str,
        # null puts the room back to As Normal in an alternative.
        vol.Optional("week"): vol.Any(
            None, {vol.Required(day): [_BLOCK] for day in DAYS}
        ),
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

    A week for the schedule that is on goes to the helper, which then syncs to
    Tado; for any other schedule it is only stored. The away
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
        week = week_from_json(msg["week"]) if msg.get("week") else None
        if "layout" in msg:
            manager.async_set_layout(climate, msg["layout"])
        if "away_temperature" in msg:
            await manager.async_set_away(climate, msg["away_temperature"])
        if "early_start" in msg:
            await manager.async_set_early_start(climate, msg["early_start"])
        if "week" in msg:
            await manager.schedules.async_set_week(climate, week, msg.get("schedule"))
    except ScheduleError as err:
        connection.send_error(msg["id"], "invalid_schedule", str(err))
        return
    connection.send_result(msg["id"], {"ok": True})


def _schedule_command(schema: dict) -> Callable:
    """An admin command on the house's schedules, reporting ScheduleError."""

    def _wrap(func: Callable[[Switcher, dict], Awaitable[Any]]) -> Callable:
        @websocket_api.websocket_command(schema)
        @websocket_api.require_admin
        @websocket_api.async_response
        @wraps(func)
        async def _handle(
            hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
        ) -> None:
            manager = _manager(hass)
            if manager is None:
                connection.send_error(
                    msg["id"], "not_loaded", "Tado Hijack Schedules is not loaded"
                )
                return
            try:
                result = await func(manager.schedules, msg)
            except ScheduleError as err:
                connection.send_error(msg["id"], "invalid_schedule", str(err))
                return
            connection.send_result(msg["id"], result or {"ok": True})

        return _handle

    return _wrap


@_schedule_command(
    {
        vol.Required("type"): f"{DOMAIN}/schedule/create",
        vol.Required("name"): str,
        vol.Optional("source", default=NORMAL): str,
        vol.Optional("shift", default=0): vol.All(
            vol.Coerce(float), vol.Range(min=-5, max=5)
        ),
        vol.Optional("shift_rooms"): [str],
        vol.Optional("every_day"): vol.In(DAYS),
    }
)
async def ws_create(schedules: Switcher, msg: dict) -> dict:
    """Add a schedule made from another one."""
    how = {
        k: msg[k] for k in ("source", "shift", "shift_rooms", "every_day") if k in msg
    }
    return {"id": schedules.async_create(msg["name"], **how)}


@_schedule_command(
    {
        vol.Required("type"): f"{DOMAIN}/schedule/rename",
        vol.Required("schedule"): str,
        vol.Required("name"): str,
    }
)
async def ws_rename(schedules: Switcher, msg: dict) -> None:
    """Rename a schedule."""
    schedules.async_rename(msg["schedule"], msg["name"])


@_schedule_command(
    {
        vol.Required("type"): f"{DOMAIN}/schedule/delete",
        vol.Required("schedule"): str,
    }
)
async def ws_delete(schedules: Switcher, msg: dict) -> None:
    """Delete a schedule that isn't on."""
    schedules.async_delete(msg["schedule"])


@_schedule_command(
    {
        vol.Required("type"): f"{DOMAIN}/schedule/use",
        vol.Required("schedule"): str,
        vol.Optional("climate"): str,
        vol.Optional("start"): cv.date,
        vol.Optional("until"): cv.date,
    }
)
async def ws_use(schedules: Switcher, msg: dict) -> None:
    """Turn a schedule on (the switch carries on after this returns)."""
    await schedules.async_use(
        msg["schedule"],
        climate=msg.get("climate"),
        first=msg.get("start"),
        last=msg.get("until"),
    )


@_schedule_command({vol.Required("type"): f"{DOMAIN}/schedule/cancel_plan"})
async def ws_cancel_plan(schedules: Switcher, msg: dict) -> None:
    """Drop the booked schedule."""
    schedules.async_cancel_plan()


@callback
def async_register_websocket(hass: HomeAssistant) -> None:
    """Register the commands."""
    websocket_api.async_register_command(hass, ws_zones)
    websocket_api.async_register_command(hass, ws_subscribe)
    websocket_api.async_register_command(hass, ws_save)
    for command in (ws_create, ws_rename, ws_delete, ws_use, ws_cancel_plan):
        websocket_api.async_register_command(hass, command)
