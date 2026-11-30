"""Tests for Early Start detection and learning (no Home Assistant)."""

from __future__ import annotations

from datetime import date

from custom_components.tado_hijack_schedules.early import (
    DEFAULT_RATE,
    EarlyStartLog,
    StepUp,
    detect_early_start,
    observed_rate,
    step_ups,
)
from custom_components.tado_hijack_schedules.model import normalise_day

# 16 until 07:00, 18 until 07:45, 15 until 18:30, 19 until 20:00, then 16.
DAY = normalise_day(
    [(0, 420, 16), (420, 465, 18), (465, 1110, 15), (1110, 1200, 19), (1200, 1440, 16)]
)


def test_step_ups_are_blocks_warmer_than_the_one_before() -> None:
    assert step_ups(DAY) == [StepUp(420, 18, 16), StepUp(1110, 19, 15)]
    off_then_on = normalise_day([(0, 360, None), (360, 1440, 17)])
    assert step_ups(off_then_on) == [StepUp(360, 17, None)]


def test_heating_unexplained_by_current_block_is_early_start() -> None:
    # 06:30, room already above the 16 °C block: heating is for 07:00.
    step = detect_early_start(DAY, 390, heating=True, room=16.4)
    assert step == StepUp(420, 18, 16)


def test_heating_towards_current_target_is_not_early_start() -> None:
    assert detect_early_start(DAY, 390, heating=True, room=15.2) is None


def test_no_heating_or_too_far_ahead_is_nothing() -> None:
    assert detect_early_start(DAY, 390, heating=False, room=16.4) is None
    # 10:00: the next step-up (18:30) is more than three hours away.
    assert detect_early_start(DAY, 600, heating=True, room=15.5) is None
    # 06:58 and 06:50: two or ten minutes ahead is more likely ordinary heating.
    assert detect_early_start(DAY, 418, heating=True, room=16.4) is None
    assert detect_early_start(DAY, 410, heating=True, room=16.4) is None


def test_off_block_heating_counts() -> None:
    day = normalise_day([(0, 360, None), (360, 1440, 17)])
    assert detect_early_start(day, 300, heating=True, room=14.0) == StepUp(
        360, 17, None
    )


def test_observed_rate() -> None:
    assert observed_rate(18, 17, 30) == 2.0
    assert observed_rate(18, 18.5, 30) is None  # already warm enough
    assert observed_rate(21, 10, 30) == 6.0  # clamped


def test_log_learns_and_forgets() -> None:
    log = EarlyStartLog()
    assert log.rate == DEFAULT_RATE
    monday = date(2026, 11, 30)
    log.record(monday, StepUp(420, 18, 16), 390, 17.0)  # 1 °C in 30 min: 2 °C/h
    assert (log.rate, log.samples) == (1.65, 1)  # 0.7 * 1.5 + 0.3 * 2.0
    assert log.seen(monday, 420)
    assert not log.seen(monday, 1110)
    log.record(date(2026, 12, 1), StepUp(420, 18, 16), 360, 17.0)  # 1 °C in 1 h
    assert abs(log.rate - 1.455) < 0.006  # 0.7 * 1.65 + 0.3 * 1.0
    log.prune(date(2026, 12, 8))
    assert [o["date"] for o in log.observed] == ["2026-12-01"]
    again = EarlyStartLog.from_json(log.to_json())
    assert again == log
    assert EarlyStartLog.from_json({"rate": "bad"}) == EarlyStartLog()


def test_one_morning_cannot_swing_the_rate() -> None:
    log = EarlyStartLog()
    log.record(date(2026, 11, 30), StepUp(960, 18, 13), 940, 17.0)  # 20 min: 3 °C/h
    assert log.rate < 2.0


def test_loading_drops_short_leads_and_resets_if_nothing_is_left() -> None:
    # Living Room as stored by 0.4.0: one 6-minute "start" pushed it to 6 °C/h.
    stale = {
        "rate": 6.0,
        "samples": 1,
        "observed": [{"date": "2026-11-30", "block": 960, "start": 954, "target": 18}],
    }
    assert EarlyStartLog.from_json(stale) == EarlyStartLog()
    good = {
        "rate": 1.57,
        "samples": 1,
        "observed": [{"date": "2026-11-30", "block": 420, "start": 355, "target": 18}],
    }
    assert EarlyStartLog.from_json(good).rate == 1.57
