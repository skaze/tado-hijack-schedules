"""Fixtures: a fake Tado Hijack zone and the integration under test."""

from __future__ import annotations

import copy
from typing import Any

import pytest
import voluptuous as vol
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.tado_hijack_schedules.const import (
    CONF_CONFIRM_TIMEOUT,
    CONF_DEBOUNCE,
    CONF_TIMETABLE_MODE,
    CONF_ZONES,
    DOMAIN,
)
from custom_components.tado_hijack_schedules.model import (
    DAYS,
    TADO_DAY_GROUPS,
    tado_blocks,
    week_from_tado_plan,
)

from .test_model import WINNIE_PLAN

HIJACK_ENTRY = "01HIJACK"
CLIMATE = "climate.winnies_room"
CALENDAR = "calendar.tado_home_14_zone_plan"
FETCH = "button.winnies_room_fetch_weekly_plan"
HELPER = "schedule.heating_winnies_room"
AWAY = "number.winnies_room_away_temperature"
EARLY = "switch.winnies_room_early_start"
POWER = "sensor.winnies_room_heating"


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations: None) -> None:
    """Enable custom integrations."""


class FakeHijack:
    """Mimics the parts of Tado Hijack the sync uses."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.timetable = "three_day"
        self.plans: dict[str, dict[str, Any]] = {
            "three_day": copy.deepcopy(WINNIE_PLAN)
        }
        self.calls: list[dict[str, Any]] = []
        self.fetches = 0
        self.updates = 0
        self.accept_writes = True
        self.away_calls: list[float] = []
        self.switch_calls: list[tuple[str, str]] = []

    def publish(self) -> None:
        """Write the calendar state as Hijack would."""
        self.updates += 1
        self.hass.states.async_set(
            CALENDAR,
            "on",
            {
                "friendly_name": "Tado Winnie’s Room Weekly Plan",
                "timetable": self.timetable,
                "plan": copy.deepcopy(self.plans[self.timetable]),
                "updated_at": self.updates,
            },
        )

    async def set_schedule(self, call: ServiceCall) -> None:
        data = dict(call.data)
        self.calls.append(data)
        if not self.accept_writes:
            return
        timetable = data["timetable"]
        if timetable not in self.plans:
            # A timetable Tado has never shown: start from the current week.
            week = week_from_tado_plan(self.plans[self.timetable])
            if timetable == "seven_day":
                self.plans[timetable] = {d: tado_blocks(week[d]) for d in DAYS}
            else:
                self.plans[timetable] = {}
        plan = self.plans[timetable]
        keys = data.get("days") or ["monday_to_sunday"]
        for key in keys:
            plan[key] = copy.deepcopy(list(data["blocks"]))
            # Keep the plan shape Hijack uses for the timetable.
            overlapping = [
                other
                for other in plan
                if other != key
                and set(TADO_DAY_GROUPS[other]) & set(TADO_DAY_GROUPS[key])
            ]
            for other in overlapping:
                plan.pop(other)
        if data.get("activate"):
            self.timetable = timetable
        if timetable == self.timetable:
            self.publish()

    async def set_away(self, call: ServiceCall) -> None:
        value = float(call.data["value"])
        self.away_calls.append(value)
        for entity_id in call.data["entity_id"]:
            old = self.hass.states.get(entity_id)
            assert old is not None
            self.hass.states.async_set(entity_id, str(value), old.attributes)

    async def switch(self, call: ServiceCall) -> None:
        for entity_id in call.data["entity_id"]:
            self.switch_calls.append((entity_id, call.service))
            self.hass.states.async_set(
                entity_id, "on" if call.service == "turn_on" else "off"
            )

    async def press(self, call: ServiceCall) -> None:
        self.fetches += 1
        self.publish()


@pytest.fixture
async def hijack(hass: HomeAssistant) -> FakeHijack:
    """Registry entries, states and services for one Hijack zone."""
    entry = MockConfigEntry(
        domain="tado_hijack", entry_id=HIJACK_ENTRY, title="Tado Home"
    )
    entry.add_to_hass(hass)
    device = dr.async_get(hass).async_get_or_create(
        config_entry_id=HIJACK_ENTRY,
        identifiers={("tado_hijack", "zone_14")},
        name="Winnie’s Room",
    )
    ent = er.async_get(hass)
    ent.async_get_or_create(
        "climate",
        "tado_hijack",
        f"{HIJACK_ENTRY}_climate_heating_14",
        suggested_object_id="winnies_room",
        device_id=device.id,
        config_entry=entry,
    )
    ent.async_get_or_create(
        "calendar",
        "tado_hijack",
        f"{HIJACK_ENTRY}_zone_14_zone_plan",
        suggested_object_id="tado_home_14_zone_plan",
        device_id=device.id,
        config_entry=entry,
    )
    ent.async_get_or_create(
        "button",
        "tado_hijack",
        f"{HIJACK_ENTRY}_refresh_zone_plan_14",
        suggested_object_id="winnies_room_fetch_weekly_plan",
        device_id=device.id,
        config_entry=entry,
    )
    ent.async_get_or_create(
        "number",
        "tado_hijack",
        f"{HIJACK_ENTRY}_away_temperature_14",
        suggested_object_id="winnies_room_away_temperature",
        device_id=device.id,
        config_entry=entry,
    )
    ent.async_get_or_create(
        "switch",
        "tado_hijack",
        f"{HIJACK_ENTRY}_early_14",
        suggested_object_id="winnies_room_early_start",
        device_id=device.id,
        config_entry=entry,
    )
    ent.async_get_or_create(
        "sensor",
        "tado_hijack",
        f"{HIJACK_ENTRY}_pwr_14",
        suggested_object_id="winnies_room_heating",
        device_id=device.id,
        config_entry=entry,
    )
    hass.states.async_set(EARLY, "off")
    hass.states.async_set(POWER, "0.0", {"unit_of_measurement": "%"})
    hass.states.async_set(
        AWAY, "12.0", {"min": 0, "max": 25, "step": 0.1, "unit_of_measurement": "°C"}
    )
    hass.states.async_set(
        CLIMATE, "auto", {"friendly_name": "Winnie’s Room", "current_temperature": 17.4}
    )
    fake = FakeHijack(hass)
    fake.publish()
    hass.services.async_register("tado_hijack", "set_schedule", fake.set_schedule)
    hass.services.async_register("button", "press", fake.press)
    for service in ("turn_on", "turn_off"):
        hass.services.async_register(
            "switch", service, fake.switch, schema=cv.make_entity_service_schema({})
        )
    hass.services.async_register(
        "number",
        "set_value",
        fake.set_away,
        schema=cv.make_entity_service_schema(
            {vol.Required("value"): vol.Coerce(float)}
        ),
    )
    assert await async_setup_component(hass, "schedule", {})
    return fake


@pytest.fixture
def options() -> dict[str, Any]:
    """Integration options (tests may change them before setup)."""
    return {
        CONF_ZONES: [CLIMATE],
        CONF_TIMETABLE_MODE: "seven_day",
        CONF_DEBOUNCE: 1,
        CONF_CONFIRM_TIMEOUT: 1,
    }


@pytest.fixture
async def integration(
    hass: HomeAssistant, hijack: FakeHijack, options: dict[str, Any]
) -> MockConfigEntry:
    """Set up the integration."""
    entry = MockConfigEntry(domain=DOMAIN, options=options, unique_id=DOMAIN)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry
