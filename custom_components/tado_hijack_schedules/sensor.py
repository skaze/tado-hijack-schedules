"""Per-zone sync status sensor."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity import EntityCategory
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import ScheduleConfigEntry
from .const import SIGNAL_STATUS, STATUSES
from .sync import ZoneSync


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ScheduleConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add one status sensor per managed zone."""
    _unlink_devices(hass, entry)
    async_add_entities(
        ScheduleSyncSensor(hass, entry, sync)
        for sync in entry.runtime_data.syncs.values()
    )


class ScheduleSyncSensor(SensorEntity):
    """Whether a zone's helper and Tado plan agree.

    Not attached to the Hijack zone device: Home Assistant does not merge an
    entity into another integration's device by identifiers, it creates a
    duplicate device instead. The entity is named after the room instead.
    """

    _attr_has_entity_name = False
    _attr_translation_key = "schedule_sync"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = list(STATUSES)
    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_should_poll = False

    def __init__(
        self, hass: HomeAssistant, entry: ScheduleConfigEntry, sync: ZoneSync
    ) -> None:
        self._sync = sync
        self._attr_unique_id = f"{entry.entry_id}_{sync.zone.zone_id}_sync"
        object_id = sync.zone.climate.split(".", 1)[1]
        self.entity_id = f"sensor.{object_id}_schedule_sync"
        self._attr_name = f"{sync.friendly_name} schedule sync"

    async def async_added_to_hass(self) -> None:
        """Follow status changes."""

        @callback
        def _changed(climate: str) -> None:
            if climate == self._sync.zone.climate:
                self.async_write_ha_state()

        self.async_on_remove(
            async_dispatcher_connect(self.hass, SIGNAL_STATUS, _changed)
        )

    @property
    def native_value(self) -> str:
        """Sync status."""
        return self._sync.status

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Linked entities and last activity."""
        sync = self._sync
        return {
            "climate": sync.zone.climate,
            "helper": sync.helper_entity_id(),
            "calendar": sync.zone.calendar,
            "message": sync.message,
            "last_push": sync.last_push.isoformat() if sync.last_push else None,
            "last_pull": sync.last_pull.isoformat() if sync.last_pull else None,
        }


def _unlink_devices(hass: HomeAssistant, entry: ScheduleConfigEntry) -> None:
    """Detach this entry from any device (0.1.0 created duplicate zone devices)."""
    registry = dr.async_get(hass)
    for device in dr.async_entries_for_config_entry(registry, entry.entry_id):
        registry.async_update_device(device.id, remove_config_entry_id=entry.entry_id)
