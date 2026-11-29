"""Tests for the pure week model."""

from __future__ import annotations

import pytest

from custom_components.tado_hijack_schedules.model import (
    DAYS,
    ScheduleError,
    best_timetable,
    changed_days,
    helper_days_from_week,
    layout_fits,
    normalise_day,
    plan_writes,
    tado_blocks,
    week_from_helper,
    week_from_json,
    week_from_tado_plan,
    week_to_json,
)

WINNIE_PLAN = {
    "monday_to_friday": [
        {"start": "00:00", "end": "07:00", "temperature": 16},
        {"start": "07:00", "end": "07:45", "temperature": 18},
        {"start": "07:45", "end": "18:30", "temperature": 15},
        {"start": "18:30", "end": "20:00", "temperature": 19},
        {"start": "20:00", "end": "00:00", "temperature": 16},
    ],
    "saturday": [
        {"start": "00:00", "end": "07:00", "temperature": 16},
        {"start": "07:00", "end": "07:45", "temperature": 18},
        {"start": "07:45", "end": "18:30", "temperature": 18},
        {"start": "18:30", "end": "20:00", "temperature": 19},
        {"start": "20:00", "end": "00:00", "temperature": 16},
    ],
    "sunday": [
        {"start": "00:00", "end": "07:00", "temperature": 16},
        {"start": "07:00", "end": "07:45", "temperature": 18},
        {"start": "07:45", "end": "18:30", "temperature": 18},
        {"start": "18:30", "end": "20:00", "temperature": 19},
        {"start": "20:00", "end": "00:00", "temperature": 16},
    ],
}

CONSERVATORY_PLAN = {
    "monday_to_sunday": [
        {"end": "07:00", "power": "OFF", "start": "00:00"},
        {"end": "22:00", "power": "OFF", "start": "07:00"},
        {"end": "00:00", "power": "OFF", "start": "22:00"},
    ]
}


def test_tado_plan_expands_and_merges() -> None:
    week = week_from_tado_plan(WINNIE_PLAN)
    assert set(week) == set(DAYS)
    assert week["tuesday"] == week["monday"]
    # 07:00-07:45 18 and 07:45-18:30 18 merge on Saturday
    assert week["saturday"] == (
        (0, 420, 16.0),
        (420, 1110, 18.0),
        (1110, 1200, 19.0),
        (1200, 1440, 16.0),
    )


def test_all_off_plan_is_one_off_block() -> None:
    week = week_from_tado_plan(CONSERVATORY_PLAN)
    assert all(day == ((0, 1440, None),) for day in week.values())


def test_helper_round_trip_preserves_heating() -> None:
    week = week_from_tado_plan(WINNIE_PLAN)
    helper = helper_days_from_week(week)
    assert helper["saturday"][-1] == {
        "from": "20:00:00",
        "to": "24:00:00",
        "data": {"temperature": 16.0},
    }
    assert week_from_helper(helper) == week


def test_helper_gaps_are_off() -> None:
    helper = {d: [] for d in DAYS}
    helper["monday"] = [
        {"from": "07:00:00", "to": "08:00:00", "data": {"temperature": 19}},
        {"from": "15:00:00", "to": "19:00:00", "data": {"temperature": 19}},
    ]
    week = week_from_helper(helper)
    assert week["monday"] == (
        (0, 420, None),
        (420, 480, 19.0),
        (480, 900, None),
        (900, 1140, 19.0),
        (1140, 1440, None),
    )
    assert week["sunday"] == ((0, 1440, None),)


def test_helper_without_temperature_is_rejected() -> None:
    helper = {d: [] for d in DAYS}
    helper["friday"] = [{"from": "07:00:00", "to": "08:00:00"}]
    with pytest.raises(ScheduleError, match="Friday 07:00 has no temperature"):
        week_from_helper(helper)


def test_overlap_and_empty_blocks_rejected() -> None:
    with pytest.raises(ScheduleError, match="overlap"):
        normalise_day([(0, 600, 16), (500, 1440, 18)])
    with pytest.raises(ScheduleError, match="empty"):
        normalise_day([(600, 600, 16)])


def test_time_max_end() -> None:
    helper = {d: [] for d in DAYS}
    helper["monday"] = [
        {"from": "22:00:00", "to": "23:59:59", "data": {"temperature": 15}}
    ]
    assert week_from_helper(helper)["monday"][-1] == (1320, 1440, 15.0)


def test_tado_blocks_shape() -> None:
    blocks = tado_blocks(((0, 420, None), (420, 480, 19.0), (480, 1440, 15.5)))
    assert blocks == [
        {"start": "00:00", "end": "07:00", "power": "OFF"},
        {"start": "07:00", "end": "08:00", "temperature": 19},
        {"start": "08:00", "end": "00:00", "temperature": 15.5},
    ]


def test_json_round_trip() -> None:
    week = week_from_tado_plan(WINNIE_PLAN)
    assert week_from_json(week_to_json(week)) == week


def test_best_timetable() -> None:
    assert best_timetable(week_from_tado_plan(CONSERVATORY_PLAN)) == "one_day"
    assert best_timetable(week_from_tado_plan(WINNIE_PLAN)) == "three_day"


def test_switch_to_seven_day_writes_whole_week_grouped_and_activates_last() -> None:
    current = week_from_tado_plan(WINNIE_PLAN)
    writes = plan_writes(current, current, "three_day")
    # Mon-Fri share blocks, Sat-Sun share blocks: two calls
    assert [w.days for w in writes] == [
        ("monday", "tuesday", "wednesday", "thursday", "friday"),
        ("saturday", "sunday"),
    ]
    assert [w.activate for w in writes] == [False, True]
    assert all(w.timetable == "seven_day" for w in writes)


def test_seven_day_only_changed_days_written() -> None:
    current = week_from_tado_plan(WINNIE_PLAN)
    target = dict(current)
    target["tuesday"] = normalise_day([(0, 1440, 17)])
    writes = plan_writes(target, current, "seven_day")
    assert len(writes) == 1
    assert writes[0].days == ("tuesday",)
    assert not writes[0].activate
    assert writes[0].service_data("climate.x") == {
        "entity_id": "climate.x",
        "timetable": "seven_day",
        "days": ["tuesday"],
        "blocks": [{"start": "00:00", "end": "00:00", "temperature": 17}],
    }


def test_no_change_no_writes() -> None:
    current = week_from_tado_plan(WINNIE_PLAN)
    assert plan_writes(current, current, "seven_day") == []
    assert plan_writes(current, current, "three_day", "auto") == []


def test_auto_mode_one_day() -> None:
    target = week_from_tado_plan(CONSERVATORY_PLAN)
    writes = plan_writes(target, None, None, "auto")
    assert len(writes) == 1
    assert writes[0].timetable == "one_day"
    assert writes[0].days == ()
    assert writes[0].activate


def test_changed_days() -> None:
    a = week_from_tado_plan(WINNIE_PLAN)
    b = dict(a)
    b["sunday"] = normalise_day([(0, 1440, None)])
    assert changed_days(a, b) == ["sunday"]
    assert changed_days(None, b) == list(DAYS)


def test_layout_fits() -> None:
    week = week_from_tado_plan(WINNIE_PLAN)
    assert layout_fits(week, "seven_day")
    assert layout_fits(week, "three_day")
    assert not layout_fits(week, "one_day")
    week["tuesday"] = normalise_day([(0, 1440, 20)])
    assert not layout_fits(week, "three_day")
