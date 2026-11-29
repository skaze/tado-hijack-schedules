"""Discover Tado Hijack heating zones from the entity registry."""

from __future__ import annotations

import re
from dataclasses import dataclass

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from .const import HELPER_PREFIX, HIJACK_DOMAIN

_PLAN_UID = re.compile(r"_zone_(\d+)_zone_plan$")
_CLIMATE_UID = re.compile(r"_climate_heating_(\d+)$")
_FETCH_UID = re.compile(r"_refresh_zone_plan_(\d+)$")
_AWAY_UID = re.compile(r"_away_temperature_(\d+)$")


@dataclass(frozen=True)
class Zone:
    """One heated Tado zone and the entities the sync uses."""

    zone_id: str
    climate: str
    calendar: str
    fetch_button: str | None
    helper_id: str
    away: str | None = None  # number.<room>_away_temperature

    @property
    def helper_entity_hint(self) -> str:
        """Expected schedule helper entity_id (the registry may differ)."""
        return f"schedule.{self.helper_id}"


def discover_zones(hass: HomeAssistant) -> dict[str, Zone]:
    """Map climate entity_id to Zone for every Hijack heating zone with a plan.

    The climate, its ``calendar.*_zone_plan``, its fetch button and its away
    temperature number sit on the same Hijack device; the zone number comes
    from the unique ids. Hot water has no climate entity, so it is never
    included.
    """
    registry = er.async_get(hass)
    by_device: dict[str, dict[str, er.RegistryEntry]] = {}
    for entry in registry.entities.values():
        if entry.platform != HIJACK_DOMAIN or entry.disabled_by or not entry.device_id:
            continue
        uid = entry.unique_id or ""
        slot = by_device.setdefault(entry.device_id, {})
        if entry.domain == "climate" and _CLIMATE_UID.search(uid):
            slot["climate"] = entry
        elif entry.domain == "calendar" and _PLAN_UID.search(uid):
            slot["calendar"] = entry
        elif entry.domain == "button" and _FETCH_UID.search(uid):
            slot["fetch"] = entry
        elif entry.domain == "number" and _AWAY_UID.search(uid):
            slot["away"] = entry

    zones: dict[str, Zone] = {}
    for slot in by_device.values():
        climate, calendar = slot.get("climate"), slot.get("calendar")
        if climate is None or calendar is None:
            continue
        match = _PLAN_UID.search(calendar.unique_id)
        assert match
        object_id = climate.entity_id.split(".", 1)[1]
        fetch, away = slot.get("fetch"), slot.get("away")
        zones[climate.entity_id] = Zone(
            zone_id=match.group(1),
            climate=climate.entity_id,
            calendar=calendar.entity_id,
            fetch_button=fetch.entity_id if fetch else None,
            helper_id=f"{HELPER_PREFIX}{object_id}",
            away=away.entity_id if away else None,
        )
    return dict(sorted(zones.items()))
