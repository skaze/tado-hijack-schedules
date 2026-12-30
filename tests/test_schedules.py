"""Switching named schedules, end to end against a fake Tado Hijack."""

from __future__ import annotations

import copy
from datetime import date, timedelta

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_capture_events,
    async_fire_time_changed,
)

from custom_components.tado_hijack_schedules.const import DOMAIN, EVENT
from custom_components.tado_hijack_schedules.helper_store import HelperStore
from custom_components.tado_hijack_schedules.model import (
    ScheduleError,
    helper_days_from_week,
    normalise_day,
    tado_blocks,
    week_from_helper,
    week_from_tado_plan,
    week_to_json,
)
from custom_components.tado_hijack_schedules.profiles import NORMAL, shift_week

from .conftest import CALENDAR, CLIMATE, FakeHijack
from .test_model import WINNIE_PLAN

STATUS = "sensor.winnies_room_schedule_sync"
SELECT = "select.heating_schedule"
NORMAL_WEEK = week_from_tado_plan(WINNIE_PLAN)
HOT_WEEK = shift_week(NORMAL_WEEK, 1)


async def _settle(hass: HomeAssistant, seconds: float = 2) -> None:
    await hass.async_block_till_done(wait_background_tasks=True)
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=seconds))
    await hass.async_block_till_done(wait_background_tasks=True)


def _tado(hass: HomeAssistant):
    return week_from_tado_plan(hass.states.get(CALENDAR).attributes["plan"])


def _helper(hass: HomeAssistant):
    return week_from_helper(HelperStore(hass).get("heating_winnies_room"))


def _book(entry: MockConfigEntry):
    return entry.runtime_data.schedules.book


async def _edit_in_tado(hass, hijack: FakeHijack, day: str, temp: float) -> None:
    """An edit in the Tado app that Hijack hasn't read yet."""
    plan = {d: tado_blocks(b) for d, b in _tado(hass).items()}
    plan[day] = [{"start": "00:00", "end": "00:00", "temperature": temp}]
    hijack.timetable = "seven_day"
    hijack.plans["seven_day"] = plan


@pytest.fixture
async def ws(hass: HomeAssistant, integration, hass_ws_client):
    client = await hass_ws_client(hass)

    async def _send(command: str, *, ok: bool = True, **msg):
        await client.send_json_auto_id({"type": f"{DOMAIN}/{command}", **msg})
        reply = await client.receive_json()
        assert reply["success"] is ok, reply
        return reply["result"] if ok else reply["error"]

    return _send


@pytest.fixture
async def hot(ws) -> str:
    return (await ws("schedule/create", name="Hot", shift=1))["id"]


async def test_existing_install_starts_on_normal(
    hass: HomeAssistant, integration: MockConfigEntry, ws, hijack: FakeHijack
) -> None:
    assert _book(integration).normal == {CLIMATE: NORMAL_WEEK}
    state = hass.states.get(SELECT)
    assert state.state == "Normal"
    assert state.attributes["options"] == ["Normal"]
    result = await ws("zones")
    assert result["schedules"]["active"] == NORMAL
    assert result["zones"][0]["schedules"] == {NORMAL: week_to_json(NORMAL_WEEK)}
    assert hijack.calls == []


async def test_switch_there_and_back(
    hass: HomeAssistant, integration: MockConfigEntry, ws, hot, hijack: FakeHijack
) -> None:
    events = async_capture_events(hass, EVENT)
    assert hijack.calls == []  # creating one changes nothing
    await ws("schedule/use", schedule=hot)
    await _settle(hass)
    assert hijack.fetches == 1  # Tado re-read first
    assert _helper(hass) == _tado(hass) == HOT_WEEK
    assert hass.states.get(STATUS).state == "in_sync"
    assert hass.states.get(SELECT).state == "Hot"
    assert _book(integration).normal[CLIMATE] == NORMAL_WEEK
    switched = [e.data for e in events if e.data["type"] == "switched"]
    assert switched[0]["schedule"] == "Hot"
    assert switched[0]["rooms"] == ["Winnie’s Room"]

    await ws("schedule/use", schedule=NORMAL)
    await _settle(hass)
    assert _helper(hass) == _tado(hass) == NORMAL_WEEK
    assert _book(integration).week(hot, CLIMATE) == HOT_WEEK


async def test_unread_tado_edit_is_kept_in_the_old_schedule(
    hass: HomeAssistant, integration: MockConfigEntry, ws, hot, hijack: FakeHijack
) -> None:
    await _edit_in_tado(hass, hijack, "friday", 20)
    await ws("schedule/use", schedule=hot)
    await _settle(hass)
    assert _book(integration).normal[CLIMATE]["friday"] == ((0, 1440, 20.0),)
    assert _tado(hass) == HOT_WEEK


async def test_tado_edit_goes_to_the_schedule_that_is_on(
    hass: HomeAssistant, integration: MockConfigEntry, ws, hijack: FakeHijack
) -> None:
    same = (await ws("schedule/create", name="Same"))["id"]
    await ws("schedule/use", schedule=same)
    await _settle(hass)
    assert hijack.calls == []  # as Normal: nothing to send, or even re-read
    assert hijack.fetches == 0
    await _edit_in_tado(hass, hijack, "friday", 20)
    hijack.publish()
    await _settle(hass)
    book = _book(integration)
    assert book.own(same, CLIMATE)
    assert book.week(same, CLIMATE)["friday"] == ((0, 1440, 20.0),)
    assert book.normal[CLIMATE] == NORMAL_WEEK
    await ws("schedule/use", schedule=NORMAL)
    await _settle(hass)
    assert _tado(hass) == NORMAL_WEEK


async def test_saving_into_a_schedule_that_is_off_sends_nothing(
    hass: HomeAssistant, integration: MockConfigEntry, ws, hot, hijack: FakeHijack
) -> None:
    week = {**HOT_WEEK, "monday": normalise_day([(0, 1440, 21)])}
    await ws("save", climate=CLIMATE, schedule=hot, week=week_to_json(week))
    await _settle(hass)
    assert hijack.calls == []
    assert _helper(hass) == NORMAL_WEEK
    assert _book(integration).week(hot, CLIMATE) == week
    await ws("save", climate=CLIMATE, schedule=hot, week=None)
    zone = (await ws("zones"))["zones"][0]
    assert zone["schedules"][hot] is None
    await ws("save", ok=False, climate=CLIMATE, schedule=NORMAL, week=None)


async def test_normal_edit_reaches_a_room_following_it(
    hass: HomeAssistant, integration: MockConfigEntry, ws, hijack: FakeHijack
) -> None:
    same = (await ws("schedule/create", name="Same"))["id"]
    await ws("schedule/use", schedule=same)
    await _settle(hass)
    week = {**NORMAL_WEEK, "monday": normalise_day([(0, 1440, 21)])}
    await ws("save", climate=CLIMATE, schedule=NORMAL, week=week_to_json(week))
    await _settle(hass)
    assert _tado(hass) == week
    assert not _book(integration).own(same, CLIMATE)


async def test_refused_write_never_reaches_a_schedule(
    hass: HomeAssistant, integration: MockConfigEntry, ws, hot, hijack: FakeHijack
) -> None:
    await ws("schedule/use", schedule=hot)
    await _settle(hass)
    # Hijack showed the write, then Tado refused Monday and it was put back.
    plan = {d: tado_blocks(b) for d, b in HOT_WEEK.items()}
    plan["monday"] = tado_blocks(NORMAL_WEEK["monday"])
    hijack.plans["seven_day"] = plan
    hijack.calls.clear()
    hijack.publish()
    await _settle(hass)
    assert hass.states.get(STATUS).state == "error"
    assert hijack.calls == []  # no retry storm
    assert _book(integration).week(hot, CLIMATE) == HOT_WEEK
    assert _helper(hass) == HOT_WEEK
    # A second refused day arriving just after doesn't start a retry loop.
    plan["tuesday"] = tado_blocks(NORMAL_WEEK["tuesday"])
    hijack.publish()
    await _settle(hass)
    assert hijack.calls == []
    assert hass.states.get(STATUS).state == "error"
    # Later, the next change in the plan sends the missing days again.
    sync = integration.runtime_data.syncs[CLIMATE]
    sync._refused_at -= timedelta(minutes=20)
    hijack.publish()
    await _settle(hass)
    assert [c["days"] for c in hijack.calls] == [["monday", "tuesday"]]
    assert _tado(hass) == HOT_WEEK
    assert hass.states.get(STATUS).state == "in_sync"


async def test_failed_switch_then_back_keeps_normal(
    hass: HomeAssistant, integration: MockConfigEntry, ws, hot, hijack: FakeHijack
) -> None:
    hijack.accept_writes = False
    await ws("schedule/use", schedule=hot)
    await _settle(hass)
    await _settle(hass, 5)
    assert hass.states.get(STATUS).state == "error"
    # Half of it got through after all.
    plan = {d: tado_blocks(b) for d, b in NORMAL_WEEK.items()}
    plan["monday"] = tado_blocks(HOT_WEEK["monday"])
    hijack.plans["seven_day"] = plan
    hijack.timetable = "seven_day"
    hijack.accept_writes = True
    await ws("schedule/use", schedule=NORMAL)
    await _settle(hass)
    assert _book(integration).normal[CLIMATE] == NORMAL_WEEK
    assert _tado(hass) == NORMAL_WEEK


async def test_restart_part_way_through_a_switch(
    hass: HomeAssistant,
    integration: MockConfigEntry,
    ws,
    hot,
    hijack: FakeHijack,
    hass_storage,
) -> None:
    await hass.config_entries.async_unload(integration.entry_id)
    # Stored as switched, but the helper and Tado still hold Normal.
    data = hass_storage[DOMAIN]["data"]
    data["schedules"]["house"] = {"schedule": hot, "until": None}
    data["zones"][CLIMATE]["switching"] = True
    assert await hass.config_entries.async_setup(integration.entry_id)
    await _settle(hass)
    book = _book(integration)
    assert (book.normal[CLIMATE], book.week(hot, CLIMATE)) == (NORMAL_WEEK, HOT_WEEK)
    assert _helper(hass) == _tado(hass) == HOT_WEEK


async def test_schedules_survive_reload(
    hass: HomeAssistant, integration: MockConfigEntry, ws, hot, hijack: FakeHijack
) -> None:
    await ws("schedule/use", schedule=hot)
    await _settle(hass)
    hijack.calls.clear()
    assert await hass.config_entries.async_reload(integration.entry_id)
    await _settle(hass)
    assert hass.states.get(SELECT).state == "Hot"
    assert _book(integration).normal[CLIMATE] == NORMAL_WEEK
    assert hijack.calls == []


async def test_until_brings_normal_back(
    hass: HomeAssistant,
    integration: MockConfigEntry,
    ws,
    hot,
    hijack: FakeHijack,
    freezer,
) -> None:
    await hass.config.async_set_time_zone("Europe/London")
    freezer.move_to("2027-01-02 12:00:00+00:00")
    # Straight to the integration: a login fails against the frozen clock.
    schedules = integration.runtime_data.schedules
    await schedules.async_use(hot, last=date(2027, 1, 3))
    await hass.async_block_till_done(wait_background_tasks=True)
    state = hass.states.get(SELECT)
    assert state.state == "Hot"
    assert state.attributes["until"] == "2027-01-04T00:00:00+00:00"
    freezer.move_to("2027-01-03 23:59:00+00:00")
    async_fire_time_changed(hass)
    await hass.async_block_till_done(wait_background_tasks=True)
    assert hass.states.get(SELECT).state == "Hot"
    freezer.move_to("2027-01-04 00:00:01+00:00")
    async_fire_time_changed(hass)
    await hass.async_block_till_done(wait_background_tasks=True)
    assert hass.states.get(SELECT).state == "Normal"
    assert _tado(hass) == NORMAL_WEEK


async def test_planned_between_two_dates(
    hass: HomeAssistant,
    integration: MockConfigEntry,
    ws,
    hot,
    hijack: FakeHijack,
    freezer,
) -> None:
    await hass.config.async_set_time_zone("Europe/London")
    freezer.move_to("2027-01-02 12:00:00+00:00")
    schedules = integration.runtime_data.schedules
    with pytest.raises(ScheduleError, match="before the first"):
        await schedules.async_use(hot, first=date(2027, 1, 5), last=date(2027, 1, 4))
    await schedules.async_use(hot, first=date(2027, 1, 5), last=date(2027, 1, 6))
    assert hass.states.get(SELECT).state == "Normal"
    assert hass.states.get(SELECT).attributes["planned"]["schedule"] == "Hot"
    for moment, expected in (
        ("2027-01-05 00:00:01+00:00", "Hot"),
        ("2027-01-07 00:00:01+00:00", "Normal"),
    ):
        freezer.move_to(moment)
        async_fire_time_changed(hass)
        await hass.async_block_till_done(wait_background_tasks=True)
        assert hass.states.get(SELECT).state == expected


async def test_one_room_on_another_schedule(
    hass: HomeAssistant, ws, hot, hijack: FakeHijack
) -> None:
    await ws("schedule/use", schedule=hot, climate=CLIMATE)
    await _settle(hass)
    state = hass.states.get(SELECT)
    assert state.state == "Normal"
    assert state.attributes["exceptions"] == {CLIMATE: "Hot"}
    assert _tado(hass) == HOT_WEEK
    zone = (await ws("zones"))["zones"][0]
    assert zone["schedule"] == hot


async def test_select_and_services(
    hass: HomeAssistant, integration: MockConfigEntry, hijack: FakeHijack
) -> None:
    plan = copy.deepcopy(WINNIE_PLAN)
    plan["sunday"] = [{"start": "00:00", "end": "00:00", "temperature": 21}]
    await hass.services.async_call(
        DOMAIN,
        "save_schedule",
        {"schedule": "Warm", "entity_id": CLIMATE, "plan": plan},
        blocking=True,
    )
    assert hijack.calls == []
    await hass.async_block_till_done()
    assert hass.states.get(SELECT).attributes["options"] == ["Normal", "Warm"]
    await hass.services.async_call(
        "select",
        "select_option",
        {"entity_id": SELECT, "option": "Warm"},
        blocking=True,
    )
    await _settle(hass)
    assert _tado(hass) == week_from_tado_plan(plan)
    await hass.services.async_call(
        DOMAIN, "use_schedule", {"schedule": "normal"}, blocking=True
    )
    await _settle(hass)
    assert _tado(hass) == NORMAL_WEEK
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "use_schedule", {"schedule": "Nope"}, blocking=True
        )
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN,
            "save_schedule",
            {"schedule": "Bad", "entity_id": CLIMATE, "plan": {"monday": [{}]}},
            blocking=True,
        )


async def test_helper_dialog_edit_goes_to_the_schedule_that_is_on(
    hass: HomeAssistant, integration: MockConfigEntry, ws, hot, hijack: FakeHijack
) -> None:
    await ws("schedule/use", schedule=hot)
    await _settle(hass)
    week = {**HOT_WEEK, "sunday": normalise_day([(0, 1440, 22)])}
    await HelperStore(hass).async_update(
        "heating_winnies_room", "Heating", None, helper_days_from_week(week)
    )
    await _settle(hass)
    assert _book(integration).week(hot, CLIMATE) == week
    assert _book(integration).normal[CLIMATE] == NORMAL_WEEK
    assert _tado(hass) == week


async def test_rename_and_delete(ws, hot, hass: HomeAssistant) -> None:
    await ws("schedule/rename", schedule=hot, name="Boost")
    assert hass.states.get(SELECT).attributes["options"] == ["Normal", "Boost"]
    await ws("schedule/use", schedule=hot)
    await _settle(hass)
    error = await ws("schedule/delete", ok=False, schedule=hot)
    assert "is on" in error["message"]
    await ws("schedule/use", schedule=NORMAL)
    await _settle(hass)
    await ws("schedule/delete", schedule=hot)
    assert hass.states.get(SELECT).attributes["options"] == ["Normal"]
