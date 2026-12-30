"""Tado Hijack Schedules: HA schedule helpers synced with Tado, plus an editor card."""

from __future__ import annotations

import logging
from functools import partial
from pathlib import Path
from typing import Any

import voluptuous as vol
from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import ATTR_ENTITY_ID, Platform
from homeassistant.core import (
    Event,
    EventStateChangedData,
    HomeAssistant,
    ServiceCall,
    callback,
)
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.storage import Store
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration
from homeassistant.util import dt as dt_util

from .const import (
    CONF_CONFIRM_TIMEOUT,
    CONF_DEBOUNCE,
    CONF_TIMETABLE_MODE,
    CONF_ZONES,
    DEFAULT_CONFIRM_TIMEOUT,
    DEFAULT_DEBOUNCE,
    DEFAULT_TIMETABLE_MODE,
    DOMAIN,
    FRONTEND_URL,
    SERVICE_SAVE_SCHEDULE,
    SERVICE_SYNC,
    SERVICE_USE_SCHEDULE,
    STORAGE_KEY,
    STORAGE_VERSION,
)
from .early import EarlyStartLog, detect_early_start
from .helper_store import HelperStore, HelperStoreError
from .model import (
    DAYS,
    LAYOUTS,
    ScheduleError,
    Week,
    week_from_json,
    week_from_tado_plan,
    week_to_json,
)
from .switcher import Switcher
from .sync import ZoneSync
from .websocket import async_register_websocket
from .zones import discover_zones

_LOGGER = logging.getLogger(__name__)

PLATFORMS = [Platform.SELECT, Platform.SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

SYNC_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_ENTITY_ID): cv.entity_ids,
        vol.Optional("direction", default="reconcile"): vol.In(
            ["reconcile", "pull", "push"]
        ),
    }
)

USE_SCHEMA = vol.Schema(
    {
        vol.Required("schedule"): cv.string,
        vol.Optional(ATTR_ENTITY_ID): cv.entity_ids,
        vol.Optional("start"): cv.date,
        vol.Optional("until"): cv.date,
    }
)
SAVE_SCHEMA = vol.Schema(
    {
        vol.Required("schedule"): cv.string,
        vol.Required(ATTR_ENTITY_ID): cv.entity_id,
        vol.Required("plan"): dict,
    }
)


class ScheduleManager:
    """Owns every zone's sync engine for one config entry."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.helpers: HelperStore | None = None
        self.syncs: dict[str, ZoneSync] = {}
        self._by_helper: dict[str, ZoneSync] = {}
        self._unsub_helpers = None
        self._unsub_early = None
        self._early_by_entity: dict[str, ZoneSync] = {}
        self._data: dict[str, Any] = {}
        self.schedules: Switcher

    async def async_setup(self) -> None:
        """Load state, link zones and start syncing."""
        self._data = await self.store.async_load() or {"zones": {}}
        self.helpers = HelperStore(self.hass)
        self.schedules = Switcher(self.hass, self, self._data.get("schedules"))
        options = self.entry.options
        found = discover_zones(self.hass)
        for climate in options.get(CONF_ZONES, []):
            zone = found.get(climate)
            if zone is None:
                _LOGGER.warning(
                    "%s is not a Tado Hijack zone with a plan; skipped", climate
                )
                continue
            stored = self._data["zones"].get(climate, {})
            saved = stored.get("last_synced")
            last: Week | None = None
            if saved:
                try:
                    last = week_from_json(saved)
                except ScheduleError:
                    last = None
            sync = ZoneSync(
                self.hass,
                zone,
                self.helpers,
                last_synced=last,
                save=self.schedule_save,
                timetable_mode=options.get(CONF_TIMETABLE_MODE, DEFAULT_TIMETABLE_MODE),
                debounce=float(options.get(CONF_DEBOUNCE, DEFAULT_DEBOUNCE)),
                confirm_timeout=float(
                    options.get(CONF_CONFIRM_TIMEOUT, DEFAULT_CONFIRM_TIMEOUT)
                ),
                wanted=partial(self._running_week, climate),
                on_week=partial(self.schedules.take_week, climate),
            )
            sync.switching = bool(stored.get("switching"))
            if stored.get("layout") in LAYOUTS:
                sync.layout = stored["layout"]
            sync.early = EarlyStartLog.from_json(stored.get("early"))
            self.syncs[climate] = sync
            self._by_helper[zone.helper_id] = sync
        self._unsub_helpers = self.helpers.listen(self._helper_changed)
        self._watch_early_start()
        for sync in self.syncs.values():
            await sync.async_start()
        self.schedules.async_start()

    def _running_week(self, climate: str) -> Week | None:
        return self.schedules.book.running_week(climate)

    # ----- Early Start ----------------------------------------------------------

    def _watch_early_start(self) -> None:
        """Watch the heating of zones that have Early Start, to see when Tado starts."""
        for sync in self.syncs.values():
            zone = sync.zone
            if not zone.early_start:
                continue
            for entity_id in (zone.climate, zone.heating_power):
                if entity_id:
                    self._early_by_entity[entity_id] = sync
        if self._early_by_entity:
            self._unsub_early = async_track_state_change_event(
                self.hass, list(self._early_by_entity), self._heating_changed
            )

    @callback
    def _heating_changed(self, event: Event[EventStateChangedData]) -> None:
        sync = self._early_by_entity.get(event.data["entity_id"])
        if sync is not None:
            self.async_check_early_start(sync)

    @callback
    def async_check_early_start(self, sync: ZoneSync) -> None:
        """Record Tado's early start for the coming block, if it has just begun."""
        zone = sync.zone
        switch = self.hass.states.get(zone.early_start) if zone.early_start else None
        if switch is None or switch.state != "on":
            return
        week, _ = sync.tado_state()
        if week is None:
            return
        climate = self.hass.states.get(zone.climate)
        attrs = climate.attributes if climate else {}
        power = self.hass.states.get(zone.heating_power) if zone.heating_power else None
        try:
            powered = power is not None and float(power.state) > 0
        except ValueError:
            powered = False
        heating = powered or attrs.get("hvac_action") == "heating"
        room = attrs.get("current_temperature")
        now = dt_util.now()
        minute = now.hour * 60 + now.minute
        day = week[DAYS[now.weekday()]]
        step = detect_early_start(
            day, minute, heating=heating, room=float(room) if room is not None else None
        )
        if step is None or sync.early.seen(now.date(), step.start):
            return
        sync.early.record(now.date(), step, minute, room)
        _LOGGER.info(
            "%s: Early Start began %d min before the %s block (rate now %.2f °C/h)",
            zone.climate,
            step.start - minute,
            f"{step.start // 60:02d}:{step.start % 60:02d}",
            sync.early.rate,
        )
        self.schedule_save()
        sync.notify_changed()

    async def async_set_early_start(self, climate: str, on: bool) -> None:
        """Turn Tado's Early Start on or off for the zone through Hijack."""
        sync = self.sync_for(climate)
        if not sync.zone.early_start:
            raise ScheduleError(f"{sync.friendly_name} has no Early Start setting")
        await self.hass.services.async_call(
            "switch",
            "turn_on" if on else "turn_off",
            {ATTR_ENTITY_ID: sync.zone.early_start},
            blocking=True,
        )
        sync.notify_changed()

    async def _helper_changed(
        self, change_type: str, item_id: str, _item: dict
    ) -> None:
        sync = self._by_helper.get(item_id)
        if sync is None:
            return
        if not sync.writing_helper and change_type != "removed":
            self.schedules.helper_edited(sync)
        sync.helper_changed(change_type)

    @callback
    def schedule_save(self) -> None:
        """Store the state shortly."""
        self.store.async_delay_save(self._snapshot, 2)

    async def async_save_now(self) -> None:
        """Store the state before going on."""
        await self.store.async_save(self._snapshot())

    @callback
    def _snapshot(self) -> dict[str, Any]:
        zones = self._data.setdefault("zones", {})
        for climate, sync in self.syncs.items():
            zone = zones.setdefault(climate, {})
            if sync.last_synced is not None:
                zone["last_synced"] = week_to_json(sync.last_synced)
            if sync.layout is not None:
                zone["layout"] = sync.layout
            else:
                zone.pop("layout", None)
            if sync.switching:
                zone["switching"] = True
            else:
                zone.pop("switching", None)
            if sync.early.samples or sync.early.observed:
                zone["early"] = sync.early.to_json()
        self._data["schedules"] = self.schedules.book.to_json()
        return self._data

    async def async_unload(self) -> None:
        """Stop every zone."""
        await self.schedules.async_stop()
        if self._unsub_helpers:
            self._unsub_helpers()
        if self._unsub_early:
            self._unsub_early()
        for sync in self.syncs.values():
            await sync.async_stop()
        await self.store.async_save(self._snapshot())

    def sync_for(self, climate: str) -> ZoneSync:
        """The zone's sync engine (raises if it isn't managed)."""
        sync = self.syncs.get(climate)
        if sync is None or self.helpers is None:
            raise ScheduleError(f"{climate} is not managed")
        return sync

    @callback
    def async_set_layout(self, climate: str, layout: str | None) -> None:
        """Remember how the card groups this zone's days while editing."""
        if layout is not None and layout not in LAYOUTS:
            raise ScheduleError(f"Unknown layout {layout!r}")
        sync = self.sync_for(climate)
        if sync.layout != layout:
            sync.layout = layout
            self.schedule_save()
            sync.notify_changed()

    async def async_set_away(self, climate: str, temperature: float) -> None:
        """Set the zone's Tado away temperature (0 is off) through Hijack."""
        sync = self.sync_for(climate)
        entity_id = sync.zone.away
        state = self.hass.states.get(entity_id) if entity_id else None
        if entity_id is None or state is None:
            raise ScheduleError(f"{sync.friendly_name} has no away temperature")
        low = float(state.attributes.get("min", 0))
        high = float(state.attributes.get("max", 25))
        if not low <= temperature <= high:
            raise ScheduleError(
                f"Away temperature must be between {low:g} and {high:g} °C"
            )
        await self.hass.services.async_call(
            "number",
            "set_value",
            {ATTR_ENTITY_ID: entity_id, "value": temperature},
            blocking=True,
        )
        sync.notify_changed()


type ScheduleConfigEntry = ConfigEntry[ScheduleManager]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register the card, websocket API and service once."""
    version = (await async_get_integration(hass, DOMAIN)).version
    await hass.http.async_register_static_paths(
        [
            StaticPathConfig(
                FRONTEND_URL,
                str(Path(__file__).parent / "frontend" / "heating-schedule-card.js"),
                cache_headers=False,
            )
        ]
    )
    add_extra_js_url(hass, f"{FRONTEND_URL}?v={version}")
    async_register_websocket(hass)

    async def _sync(call: ServiceCall) -> None:
        manager = _manager(hass)
        for climate in call.data[ATTR_ENTITY_ID]:
            sync = manager.syncs.get(climate)
            if sync is None:
                raise ServiceValidationError(f"{climate} is not a managed zone")
            try:
                await sync.async_force(call.data["direction"])
            except ScheduleError as err:
                raise HomeAssistantError(str(err)) from err

    async def _use(call: ServiceCall) -> None:
        schedules = _manager(hass).schedules
        try:
            schedule = schedules.book.find(call.data["schedule"])
            for climate in call.data.get(ATTR_ENTITY_ID) or [None]:
                await schedules.async_use(
                    schedule,
                    climate=climate,
                    first=call.data.get("start"),
                    last=call.data.get("until"),
                    wait=True,
                )
        except ScheduleError as err:
            raise ServiceValidationError(str(err)) from err

    async def _save(call: ServiceCall) -> None:
        schedules = _manager(hass).schedules
        try:
            week = week_from_tado_plan(call.data["plan"])
            _manager(hass).sync_for(call.data[ATTR_ENTITY_ID])
            try:
                schedule = schedules.book.find(call.data["schedule"])
            except ScheduleError:
                schedule = schedules.async_create(call.data["schedule"])
            await schedules.async_set_week(call.data[ATTR_ENTITY_ID], week, schedule)
        except (ScheduleError, KeyError, TypeError, AttributeError) as err:
            raise ServiceValidationError(f"Invalid schedule: {err}") from err

    hass.services.async_register(DOMAIN, SERVICE_SYNC, _sync, schema=SYNC_SCHEMA)
    hass.services.async_register(DOMAIN, SERVICE_USE_SCHEDULE, _use, schema=USE_SCHEMA)
    hass.services.async_register(
        DOMAIN, SERVICE_SAVE_SCHEDULE, _save, schema=SAVE_SCHEMA
    )
    return True


def _manager(hass: HomeAssistant) -> ScheduleManager:
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    if not entries:
        raise ServiceValidationError("Tado Hijack Schedules is not loaded")
    return entries[0].runtime_data


async def async_setup_entry(hass: HomeAssistant, entry: ScheduleConfigEntry) -> bool:
    """Set up from a config entry."""
    manager = ScheduleManager(hass, entry)
    try:
        await manager.async_setup()
    except HelperStoreError as err:
        _LOGGER.error("%s", err)
        return False
    entry.runtime_data = manager
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_options_updated))
    return True


async def _options_updated(hass: HomeAssistant, entry: ScheduleConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ScheduleConfigEntry) -> bool:
    """Unload a config entry."""
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        await entry.runtime_data.async_unload()
    return unloaded
