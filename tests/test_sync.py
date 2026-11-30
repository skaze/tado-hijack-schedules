"""End-to-end sync tests against real Home Assistant with a fake Tado Hijack."""

from __future__ import annotations

import copy
from datetime import timedelta

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_capture_events,
    async_fire_time_changed,
)

from custom_components.tado_hijack_schedules.const import DOMAIN, EVENT
from custom_components.tado_hijack_schedules.helper_store import HelperStore
from custom_components.tado_hijack_schedules.model import (
    helper_days_from_week,
    normalise_day,
    week_from_helper,
    week_from_tado_plan,
    week_to_json,
)

from .conftest import AWAY, CALENDAR, CLIMATE, EARLY, HELPER, POWER, FakeHijack
from .test_model import WINNIE_PLAN

STATUS = "sensor.winnies_room_schedule_sync"


async def _settle(hass: HomeAssistant, seconds: float = 2) -> None:
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=seconds))
    await hass.async_block_till_done(wait_background_tasks=True)


def _helper_week(hass: HomeAssistant):
    item = HelperStore(hass).get("heating_winnies_room")
    assert item is not None
    return week_from_helper(item)


async def test_setup_creates_helper_from_tado(
    hass: HomeAssistant, integration: MockConfigEntry, hijack: FakeHijack
) -> None:
    state = hass.states.get(HELPER)
    assert state is not None
    assert state.name == "Heating Winnie’s Room"
    assert _helper_week(hass) == week_from_tado_plan(WINNIE_PLAN)
    assert hass.states.get(STATUS).state == "in_sync"
    assert hijack.calls == []


async def test_helper_edit_pushes_to_tado(
    hass: HomeAssistant, integration: MockConfigEntry, hijack: FakeHijack
) -> None:
    events = async_capture_events(hass, EVENT)
    week = _helper_week(hass)
    week["tuesday"] = normalise_day([(0, 420, 16), (420, 1320, 19), (1320, 1440, 16)])
    store = HelperStore(hass)
    await store.async_update(
        "heating_winnies_room",
        "Heating Winnie’s Room",
        None,
        helper_days_from_week(week),
    )
    await hass.async_block_till_done()
    assert hass.states.get(STATUS).state == "pending"
    await _settle(hass)

    # Zone was three_day, so the whole week goes to seven_day, grouped by blocks.
    assert [c["days"] for c in hijack.calls] == [
        ["monday", "wednesday", "thursday", "friday"],
        ["tuesday"],
        ["saturday", "sunday"],
    ]
    assert [c.get("activate", False) for c in hijack.calls] == [False, False, True]
    assert hijack.timetable == "seven_day"
    assert week_from_tado_plan(hass.states.get(CALENDAR).attributes["plan"]) == week
    assert hass.states.get(STATUS).state == "in_sync"
    pushed = [e for e in events if e.data["type"] == "pushed"]
    assert pushed and pushed[0].data["days"] == ["tuesday"]
    # No echo: the helper was not rewritten by a pull.
    assert not [e for e in events if e.data["type"] == "pulled"]

    # A second edit on seven_day only writes the changed day.
    hijack.calls.clear()
    week["sunday"] = normalise_day([(0, 1440, 15)])
    await store.async_update(
        "heating_winnies_room",
        "Heating Winnie’s Room",
        None,
        helper_days_from_week(week),
    )
    await _settle(hass)
    assert [c["days"] for c in hijack.calls] == [["sunday"]]


async def test_tado_change_pulls_into_helper(
    hass: HomeAssistant, integration: MockConfigEntry, hijack: FakeHijack
) -> None:
    plan = copy.deepcopy(WINNIE_PLAN)
    plan["sunday"][3]["temperature"] = 21
    hijack.plans["three_day"] = plan
    hijack.publish()
    await hass.async_block_till_done(wait_background_tasks=True)
    assert _helper_week(hass)["sunday"] == week_from_tado_plan(plan)["sunday"]
    assert hijack.calls == []
    assert hass.states.get(STATUS).state == "in_sync"
    # The helper write from the pull must not be pushed back.
    await _settle(hass)
    assert hijack.calls == []


async def test_conflict_keeps_ha_and_notifies(
    hass: HomeAssistant, integration: MockConfigEntry, hijack: FakeHijack, monkeypatch
) -> None:
    events = async_capture_events(hass, EVENT)
    created = []
    from homeassistant.components import persistent_notification

    orig = persistent_notification.async_create

    def _capture(hass_, message, title=None, notification_id=None):
        created.append(notification_id)
        orig(hass_, message, title, notification_id)

    monkeypatch.setattr(
        "custom_components.tado_hijack_schedules.sync.persistent_notification.async_create",
        _capture,
    )
    week = _helper_week(hass)
    week["monday"] = normalise_day([(0, 1440, 18)])
    await HelperStore(hass).async_update(
        "heating_winnies_room",
        "Heating Winnie’s Room",
        None,
        helper_days_from_week(week),
    )
    # Tado changes Saturday before the debounce fires.
    plan = copy.deepcopy(hijack.plans["three_day"])
    plan["saturday"][0]["temperature"] = 12
    hijack.plans["three_day"] = plan
    hijack.publish()
    await hass.async_block_till_done(wait_background_tasks=True)
    await _settle(hass)

    assert any(e.data["type"] == "conflict" for e in events)
    assert week_from_tado_plan(hass.states.get(CALENDAR).attributes["plan"]) == week
    assert _helper_week(hass) == week
    assert f"{DOMAIN}_14_conflict" in created


async def test_unconfirmed_push_fetches_then_errors(
    hass: HomeAssistant, integration: MockConfigEntry, hijack: FakeHijack
) -> None:
    hijack.accept_writes = False
    week = _helper_week(hass)
    week["friday"] = normalise_day([(0, 1440, 20)])
    await HelperStore(hass).async_update(
        "heating_winnies_room",
        "Heating Winnie’s Room",
        None,
        helper_days_from_week(week),
    )
    await _settle(hass)
    await _settle(hass, 5)
    assert hijack.fetches == 1
    state = hass.states.get(STATUS)
    assert state.state == "error"
    assert "did not confirm" in state.attributes["message"]


async def test_invalid_helper_is_an_error(
    hass: HomeAssistant, integration: MockConfigEntry, hijack: FakeHijack
) -> None:
    days = helper_days_from_week(_helper_week(hass))
    days["monday"].append({"from": "23:00:00", "to": "23:30:00"})
    days["monday"][-2]["to"] = "23:00:00"
    await HelperStore(hass).async_update(
        "heating_winnies_room", "Heating Winnie’s Room", None, days
    )
    await _settle(hass)
    state = hass.states.get(STATUS)
    assert state.state == "error"
    assert "no temperature" in state.attributes["message"]
    assert hijack.calls == []


async def test_restart_keeps_sync_state(
    hass: HomeAssistant, integration: MockConfigEntry, hijack: FakeHijack
) -> None:
    assert await hass.config_entries.async_reload(integration.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(STATUS).state == "in_sync"
    assert hijack.calls == []


async def test_ws_zones_and_save(
    hass: HomeAssistant,
    integration: MockConfigEntry,
    hijack: FakeHijack,
    hass_ws_client,
) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": f"{DOMAIN}/zones"})
    msg = await client.receive_json()
    assert msg["success"]
    zone = msg["result"]["zones"][0]
    assert zone["climate"] == CLIMATE
    assert zone["helper"] == HELPER
    assert zone["status"] == "in_sync"
    assert zone["week"] == zone["tado_week"]

    week = week_from_tado_plan(WINNIE_PLAN)
    week["wednesday"] = normalise_day([(0, 360, None), (360, 1440, 17.5)])
    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/save", "climate": CLIMATE, "week": week_to_json(week)}
    )
    msg = await client.receive_json()
    assert msg["success"], msg
    await _settle(hass)
    assert week_from_tado_plan(hass.states.get(CALENDAR).attributes["plan"]) == week

    bad = week_to_json(week)
    bad["monday"] = [[0, 600, 16], [500, 1440, 18]]
    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/save", "climate": CLIMATE, "week": bad}
    )
    msg = await client.receive_json()
    assert not msg["success"]
    assert msg["error"]["code"] == "invalid_schedule"


async def test_sync_service_pull_recreates_deleted_helper(
    hass: HomeAssistant, integration: MockConfigEntry, hijack: FakeHijack
) -> None:
    from homeassistant.helpers import entity_registry as er

    from custom_components.tado_hijack_schedules.helper_store import (
        get_schedule_collection,
    )

    await get_schedule_collection(hass).async_delete_item("heating_winnies_room")
    await hass.async_block_till_done()
    assert hass.states.get(STATUS).state == "error"
    await hass.services.async_call(
        DOMAIN, "sync_zone", {"entity_id": CLIMATE, "direction": "pull"}, blocking=True
    )
    await hass.async_block_till_done()
    assert hass.states.get(STATUS).state == "in_sync"
    assert er.async_get(hass).async_get_entity_id(
        "schedule", "schedule", "heating_winnies_room"
    )


async def test_plan_missing_at_start_then_arrives(
    hass: HomeAssistant, hijack: FakeHijack, options
) -> None:
    hass.states.async_set(CALENDAR, "off", {"friendly_name": "Plan"})
    entry = MockConfigEntry(domain=DOMAIN, options=options, unique_id=DOMAIN)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(STATUS).state == "waiting_for_tado"
    assert hass.states.get(HELPER) is None
    hijack.publish()
    await hass.async_block_till_done(wait_background_tasks=True)
    assert hass.states.get(STATUS).state == "in_sync"
    assert _helper_week(hass) == week_from_tado_plan(WINNIE_PLAN)
    assert hijack.calls == []


async def test_restart_with_plan_late_recovers(
    hass: HomeAssistant, integration: MockConfigEntry, hijack: FakeHijack
) -> None:
    await hass.config_entries.async_unload(integration.entry_id)
    hass.states.async_set(CALENDAR, "off", {"friendly_name": "Plan"})
    assert await hass.config_entries.async_setup(integration.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(STATUS).state == "waiting_for_tado"
    hijack.publish()
    await hass.async_block_till_done(wait_background_tasks=True)
    assert hass.states.get(STATUS).state == "in_sync"
    assert hijack.calls == []


async def _ws(client, **msg):
    await client.send_json_auto_id(msg)
    return await client.receive_json()


async def test_layout_defaults_to_week_shape_and_persists(
    hass: HomeAssistant,
    integration: MockConfigEntry,
    hijack: FakeHijack,
    hass_ws_client,
) -> None:
    client = await hass_ws_client(hass)
    zone = (await _ws(client, type=f"{DOMAIN}/zones"))["result"]["zones"][0]
    # Winnie's plan has identical weekdays: shown as Mon-Fri / Sat / Sun.
    assert zone["layout"] == "three_day"
    assert zone["layout_saved"] is False

    msg = await _ws(client, type=f"{DOMAIN}/save", climate=CLIMATE, layout="seven_day")
    assert msg["success"], msg
    await _settle(hass)
    assert hijack.calls == []  # a layout is card-only; Tado is untouched

    assert await hass.config_entries.async_reload(integration.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)
    zone = (await _ws(client, type=f"{DOMAIN}/zones"))["result"]["zones"][0]
    assert zone["layout"] == "seven_day"
    assert zone["layout_saved"] is True
    assert zone["status"] == "in_sync"

    msg = await _ws(client, type=f"{DOMAIN}/save", climate=CLIMATE, layout="two_day")
    assert not msg["success"]


async def test_away_temperature_read_and_set(
    hass: HomeAssistant,
    integration: MockConfigEntry,
    hijack: FakeHijack,
    hass_ws_client,
) -> None:
    client = await hass_ws_client(hass)
    zone = (await _ws(client, type=f"{DOMAIN}/zones"))["result"]["zones"][0]
    assert zone["away_entity"] == AWAY
    assert zone["away_temperature"] == 12.0

    msg = await _ws(
        client, type=f"{DOMAIN}/save", climate=CLIMATE, away_temperature=14.5
    )
    assert msg["success"], msg
    assert hijack.away_calls == [14.5]
    assert hass.states.get(AWAY).state == "14.5"

    msg = await _ws(client, type=f"{DOMAIN}/save", climate=CLIMATE, away_temperature=0)
    assert msg["success"], msg
    assert hijack.away_calls == [14.5, 0.0]

    msg = await _ws(client, type=f"{DOMAIN}/save", climate=CLIMATE, away_temperature=40)
    assert not msg["success"]
    assert hijack.away_calls == [14.5, 0.0]
    assert hijack.calls == []


async def test_save_week_layout_and_away_together(
    hass: HomeAssistant,
    integration: MockConfigEntry,
    hijack: FakeHijack,
    hass_ws_client,
) -> None:
    client = await hass_ws_client(hass)
    week = week_from_tado_plan(WINNIE_PLAN)
    for day in ("saturday", "sunday"):
        week[day] = week["monday"]
    msg = await _ws(
        client,
        type=f"{DOMAIN}/save",
        climate=CLIMATE,
        week=week_to_json(week),
        layout="one_day",
        away_temperature=10,
    )
    assert msg["success"], msg
    await _settle(hass)
    assert week_from_tado_plan(hass.states.get(CALENDAR).attributes["plan"]) == week
    assert hijack.away_calls == [10.0]
    zone = (await _ws(client, type=f"{DOMAIN}/zones"))["result"]["zones"][0]
    assert zone["layout"] == "one_day"


async def test_early_start_toggle_and_learning(
    hass: HomeAssistant,
    integration: MockConfigEntry,
    hijack: FakeHijack,
    hass_ws_client,
    freezer,
) -> None:
    client = await hass_ws_client(hass)
    zone = (await _ws(client, type=f"{DOMAIN}/zones"))["result"]["zones"][0]
    assert zone["early_start"]["entity"] == EARLY
    assert zone["heating_power"] == POWER
    assert zone["early_start"]["on"] is False
    assert zone["early_start"]["samples"] == 0

    # Heating while Early Start is off teaches nothing.
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to("2026-11-30 06:30:00+00:00")  # a Monday
    hass.states.async_set(
        CLIMATE, "auto", {"current_temperature": 17.0, "hvac_action": "heating"}
    )
    hass.states.async_set(POWER, "40.0")
    await hass.async_block_till_done()
    zone = (await _ws(client, type=f"{DOMAIN}/zones"))["result"]["zones"][0]
    assert zone["early_start"]["observed"] == []

    msg = await _ws(client, type=f"{DOMAIN}/save", climate=CLIMATE, early_start=True)
    assert msg["success"], msg
    assert hijack.switch_calls == [(EARLY, "turn_on")]

    # 06:35, room 17 °C (above the 16 °C block), radiator heating: Tado is
    # warming up for the 18 °C block at 07:00, 25 minutes early.
    freezer.move_to("2026-11-30 06:35:00+00:00")
    hass.states.async_set(POWER, "55.0")
    await hass.async_block_till_done()
    zone = (await _ws(client, type=f"{DOMAIN}/zones"))["result"]["zones"][0]
    early = zone["early_start"]
    assert early["on"] is True
    assert early["observed"] == [
        {"date": "2026-11-30", "block": 420, "start": 395, "target": 18.0}
    ]
    # 1 °C in 25 min is 2.4 °C/h, blended with the 1.5 default
    assert (early["rate"], early["samples"]) == (1.77, 1)

    # More heating for the same block isn't a second observation.
    freezer.move_to("2026-11-30 06:40:00+00:00")
    hass.states.async_set(POWER, "70.0")
    await hass.async_block_till_done()
    zone = (await _ws(client, type=f"{DOMAIN}/zones"))["result"]["zones"][0]
    assert len(zone["early_start"]["observed"]) == 1

    # What was learned survives a restart.
    assert await hass.config_entries.async_reload(integration.entry_id)
    await hass.async_block_till_done()
    # Same connection: a new login would fail against the frozen clock.
    zone = (await _ws(client, type=f"{DOMAIN}/zones"))["result"]["zones"][0]
    assert zone["early_start"]["samples"] == 1
    assert hijack.calls == []  # none of this touched the schedule


async def test_presets_default_and_from_options(
    hass: HomeAssistant,
    integration: MockConfigEntry,
    hass_ws_client,
) -> None:
    client = await hass_ws_client(hass)
    msg = await _ws(client, type=f"{DOMAIN}/zones")
    assert msg["result"]["presets"] == [
        {"name": "Off", "temperature": None},
        {"name": "Setback", "temperature": 13.0},
        {"name": "Eco", "temperature": 16.0},
        {"name": "Comfort", "temperature": 19.0},
        {"name": "Warm", "temperature": 21.0},
    ]

    hass.config_entries.async_update_entry(
        integration,
        options={
            **integration.options,
            "preset_2_name": "Frost guard",
            "preset_2_temperature": 10.5,
            "preset_5_name": "  ",
            "preset_5_temperature": 0,
        },
    )
    await hass.async_block_till_done()
    msg = await _ws(client, type=f"{DOMAIN}/zones")
    presets = msg["result"]["presets"]
    assert presets[1] == {"name": "Frost guard", "temperature": 10.5}
    assert presets[4] == {"name": "Warm", "temperature": None}  # blank name: default


async def test_options_form_offers_presets(
    hass: HomeAssistant, integration: MockConfigEntry
) -> None:
    result = await hass.config_entries.options.async_init(integration.entry_id)
    keys = {str(k) for k in result["data_schema"].schema}
    for n in range(1, 6):
        assert f"preset_{n}_name" in keys
        assert f"preset_{n}_temperature" in keys
