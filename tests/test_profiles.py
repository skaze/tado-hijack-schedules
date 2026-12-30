"""Rules for named schedules (no Home Assistant)."""

from __future__ import annotations

from datetime import UTC, datetime

import pytest

from custom_components.tado_hijack_schedules.model import (
    DAYS,
    ScheduleError,
    normalise_day,
)
from custom_components.tado_hijack_schedules.profiles import NORMAL, ScheduleBook

LIVING, HALL = "climate.living", "climate.hall"


def _flat(temp: float | None):
    return {d: normalise_day([(0, 1440, temp)]) for d in DAYS}


def _at(day: int, hour: int = 0) -> datetime:
    return datetime(2027, 1, day, hour, tzinfo=UTC)


@pytest.fixture
def book() -> ScheduleBook:
    weekend = normalise_day([(0, 480, 14), (480, 1440, 19)])
    living = {**_flat(16), "saturday": weekend}
    return ScheduleBook(normal={LIVING: living, HALL: _flat(15)})


def test_copy_of_normal_follows_later_edits(book: ScheduleBook) -> None:
    sid = book.create("Copy")
    assert not book.own(sid, LIVING)
    book.set_week(NORMAL, LIVING, _flat(17))
    assert book.week(sid, LIVING) == _flat(17)


def test_weekend_every_day_leaves_unchanged_rooms_as_normal(book: ScheduleBook) -> None:
    sid = book.create("Home all day", every_day="saturday")
    assert book.week(sid, LIVING)["monday"] == book.normal[LIVING]["saturday"]
    assert book.own(sid, LIVING)
    assert not book.own(sid, HALL)


def test_shift_is_limited_to_rooms_and_range(book: ScheduleBook) -> None:
    book.normal[HALL] = {**_flat(24.5), "monday": normalise_day([(0, 1440, None)])}
    sid = book.create("Hot", shift=1, shift_rooms=[HALL])
    assert not book.own(sid, LIVING)
    assert book.week(sid, HALL)["tuesday"] == _flat(25)["monday"]
    assert book.week(sid, HALL)["monday"][0][2] is None  # off stays off


def test_copy_of_an_alternative(book: ScheduleBook) -> None:
    hot = book.create("Hot", shift=2)
    hotter = book.create("Hotter", source=hot, shift=1)
    assert book.week(hotter, HALL) == _flat(18)


def test_names(book: ScheduleBook) -> None:
    sid = book.create("  Home   all day ")
    assert book.name(sid) == "Home all day"
    assert book.find("home ALL day") == sid
    for bad in ("", "normal", "Away", "HOME ALL DAY", "x" * 41):
        with pytest.raises(ScheduleError):
            book.create(bad)
    book.rename(sid, "Home All Day")  # its own name, recased
    with pytest.raises(ScheduleError):
        book.rename(NORMAL, "Usual")


def test_house_switch_ends_room_exceptions(book: ScheduleBook) -> None:
    hot = book.create("Hot", shift=1)
    book.use(hot, climate=HALL)
    assert (book.running(HALL), book.running(LIVING)) == (hot, NORMAL)
    book.use(NORMAL, climate=HALL)
    assert book.exceptions == {}
    book.use(hot, climate=HALL)
    book.use(NORMAL)
    assert book.running(HALL) == NORMAL


def test_delete_refused_while_used_or_planned(book: ScheduleBook) -> None:
    hot = book.create("Hot", shift=1)
    book.use(hot, climate=HALL)
    with pytest.raises(ScheduleError, match="is on"):
        book.delete(hot)
    book.use(NORMAL)
    book.plan(hot, _at(3), _at(5))
    with pytest.raises(ScheduleError, match="planned"):
        book.delete(hot)
    book.planned = None
    book.delete(hot)
    assert hot not in book.names


def test_plan_runs_then_normal_returns(book: ScheduleBook) -> None:
    hot = book.create("Hot", shift=1)
    book.plan(hot, _at(3), _at(5))
    assert book.next_change() == _at(3)
    book.advance(_at(2))
    assert book.house.schedule == NORMAL
    book.advance(_at(3))
    assert book.house.schedule == hot
    assert book.next_change() == _at(5)
    book.advance(_at(5))
    assert book.house.schedule == NORMAL
    assert book.next_change() is None


def test_plan_missed_entirely_is_dropped(book: ScheduleBook) -> None:
    hot = book.create("Hot", shift=1)
    book.plan(hot, _at(3), _at(5))
    book.advance(_at(9))
    assert book.house.schedule == NORMAL
    assert book.planned is None


def test_plan_starting_as_another_ends(book: ScheduleBook) -> None:
    hot, home = book.create("Hot", shift=1), book.create("Home")
    book.use(hot, until=_at(3))
    book.plan(home, _at(3), None)
    book.advance(_at(3))
    assert book.house.schedule == home


def test_round_trip(book: ScheduleBook) -> None:
    hot = book.create("Hot", shift=1)
    book.use(hot, until=_at(5))
    book.use(NORMAL, climate=HALL, until=_at(4))
    book.plan(hot, _at(7), None)
    assert book.copy() == book
    assert ScheduleBook.from_json(None) == ScheduleBook()
