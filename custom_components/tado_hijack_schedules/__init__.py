"""Tado Hijack Schedules: HA schedule helpers synced with Tado, plus an editor card."""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Any

import voluptuous as vol
from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import ATTR_ENTITY_ID, Platform
from homeassistant.core import HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.storage import Store
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration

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
    SERVICE_SYNC,
    STORAGE_KEY,
    STORAGE_VERSION,
    TEMP_KEY,
)
from .helper_store import HelperStore, HelperStoreError
from .model import (
    LAYOUTS,
    ScheduleError,
    Week,
    helper_days_from_week,
    week_from_json,
    week_to_json,
)
from .sync import ZoneSync
from .websocket import async_register_websocket
from .zones import discover_zones

_LOGGER = logging.getLogger(__name__)

PLATFORMS = [Platform.SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

SYNC_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_ENTITY_ID): cv.entity_ids,
        vol.Optional("direction", default="reconcile"): vol.In(
            ["reconcile", "pull", "push"]
        ),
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
        self._data: dict[str, Any] = {}

    async def async_setup(self) -> None:
        """Load state, link zones and start syncing."""
        self._data = await self.store.async_load() or {"zones": {}}
        self.helpers = HelperStore(self.hass)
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
                save=self._schedule_save,
                timetable_mode=options.get(CONF_TIMETABLE_MODE, DEFAULT_TIMETABLE_MODE),
                debounce=float(options.get(CONF_DEBOUNCE, DEFAULT_DEBOUNCE)),
                confirm_timeout=float(
                    options.get(CONF_CONFIRM_TIMEOUT, DEFAULT_CONFIRM_TIMEOUT)
                ),
            )
            if stored.get("layout") in LAYOUTS:
                sync.layout = stored["layout"]
            self.syncs[climate] = sync
            self._by_helper[zone.helper_id] = sync
        self._unsub_helpers = self.helpers.listen(self._helper_changed)
        for sync in self.syncs.values():
            await sync.async_start()

    async def _helper_changed(
        self, change_type: str, item_id: str, _item: dict
    ) -> None:
        sync = self._by_helper.get(item_id)
        if sync is not None:
            sync.helper_changed(change_type)

    @callback
    def _schedule_save(self) -> None:
        self.store.async_delay_save(self._snapshot, 2)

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
        return self._data

    async def async_unload(self) -> None:
        """Stop every zone."""
        if self._unsub_helpers:
            self._unsub_helpers()
        for sync in self.syncs.values():
            await sync.async_stop()
        await self.store.async_save(self._snapshot())

    def _sync_for(self, climate: str) -> ZoneSync:
        sync = self.syncs.get(climate)
        if sync is None or self.helpers is None:
            raise ScheduleError(f"{climate} is not managed")
        return sync

    @callback
    def async_set_layout(self, climate: str, layout: str | None) -> None:
        """Remember how the card groups this zone's days while editing."""
        if layout is not None and layout not in LAYOUTS:
            raise ScheduleError(f"Unknown layout {layout!r}")
        sync = self._sync_for(climate)
        if sync.layout != layout:
            sync.layout = layout
            self._schedule_save()
            sync.notify_changed()

    async def async_set_away(self, climate: str, temperature: float) -> None:
        """Set the zone's Tado away temperature (0 is off) through Hijack."""
        sync = self._sync_for(climate)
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

    async def async_save_week(self, climate: str, week: Week) -> None:
        """Write a week to the zone's helper; the change listener pushes it."""
        sync = self._sync_for(climate)
        assert self.helpers is not None
        if self.helpers.get(sync.zone.helper_id) is None:
            raise ScheduleError(
                "The helper does not exist yet; fetch the Tado plan first"
            )
        item = self.helpers.get(sync.zone.helper_id) or {}
        await self.helpers.async_update(
            sync.zone.helper_id,
            item.get("name", f"Heating {sync.friendly_name}"),
            item.get("icon"),
            helper_days_from_week(week, TEMP_KEY),
        )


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

    hass.services.async_register(DOMAIN, SERVICE_SYNC, _sync, schema=SYNC_SCHEMA)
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
