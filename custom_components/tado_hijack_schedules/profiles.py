"""Named house schedules: Normal plus any alternatives, and which one is on.

Pure (no Home Assistant imports), so the rules can be tested in isolation.

Normal holds a week for every room. An alternative holds a week only for the
rooms that differ; a room it doesn't hold is "As Normal" and follows later
edits to Normal. One schedule is on for the house, and a single room can be put
on a different one. The schedule helpers always hold whatever is on.
"""

from __future__ import annotations

import secrets
from collections.abc import Iterable, Mapping
from dataclasses import dataclass, field
from datetime import datetime
from typing import Any

from .model import (
    DAYS,
    ScheduleError,
    Week,
    normalise_day,
    week_from_json,
    week_to_json,
)

NORMAL = "normal"
NORMAL_NAME = "Normal"
# "Away" is Tado's own away temperatures, shown beside the schedules in the card.
RESERVED_NAMES = ("normal", "away")
MAX_NAME = 40
SHIFT_MIN, SHIFT_MAX = 5.0, 25.0


@dataclass
class Use:
    """A schedule in use, optionally until a moment (exclusive)."""

    schedule: str
    until: datetime | None = None

    def to_json(self) -> dict[str, Any]:
        """Serialise for storage and the card."""
        return {
            "schedule": self.schedule,
            "until": self.until.isoformat() if self.until else None,
        }

    @classmethod
    def from_json(cls, raw: Mapping[str, Any]) -> Use:
        """Read a stored use."""
        until = raw.get("until")
        return cls(
            str(raw["schedule"]), datetime.fromisoformat(until) if until else None
        )


@dataclass
class Plan(Use):
    """A schedule booked to start later."""

    start: datetime | None = None

    def to_json(self) -> dict[str, Any]:
        """Serialise for storage and the card."""
        return {
            **super().to_json(),
            "start": self.start.isoformat() if self.start else None,
        }


@dataclass
class ScheduleBook:
    """Every schedule and what is on."""

    names: dict[str, str] = field(default_factory=dict)  # alternatives, in order
    normal: dict[str, Week] = field(default_factory=dict)
    rooms: dict[str, dict[str, Week]] = field(default_factory=dict)
    house: Use = field(default_factory=lambda: Use(NORMAL))
    exceptions: dict[str, Use] = field(default_factory=dict)
    planned: Plan | None = None

    # ----- storage --------------------------------------------------------------

    def to_json(self) -> dict[str, Any]:
        """Serialise for storage."""
        return {
            "normal": {c: week_to_json(w) for c, w in self.normal.items()},
            "alternatives": [
                {
                    "id": sid,
                    "name": name,
                    "rooms": {
                        c: week_to_json(w) for c, w in self.rooms.get(sid, {}).items()
                    },
                }
                for sid, name in self.names.items()
            ],
            "house": self.house.to_json(),
            "exceptions": {c: use.to_json() for c, use in self.exceptions.items()},
            "planned": self.planned.to_json() if self.planned else None,
        }

    @classmethod
    def from_json(cls, raw: Mapping[str, Any] | None) -> ScheduleBook:
        """Read stored schedules; nothing stored gives just Normal."""
        book = cls()
        if not raw:
            return book
        book.normal = {c: week_from_json(w) for c, w in raw.get("normal", {}).items()}
        for item in raw.get("alternatives", []):
            book.names[item["id"]] = item["name"]
            book.rooms[item["id"]] = {
                c: week_from_json(w) for c, w in item.get("rooms", {}).items()
            }
        if raw.get("house"):
            book.house = Use.from_json(raw["house"])
        book.exceptions = {
            c: Use.from_json(u) for c, u in raw.get("exceptions", {}).items()
        }
        if plan := raw.get("planned"):
            use = Use.from_json(plan)
            book.planned = Plan(
                use.schedule, use.until, datetime.fromisoformat(plan["start"])
            )
        return book

    def copy(self) -> ScheduleBook:
        """An independent copy (weeks are immutable per day, so this is cheap)."""
        return ScheduleBook.from_json(self.to_json())

    # ----- reading --------------------------------------------------------------

    def require(self, schedule: str) -> None:
        """Raise unless the schedule exists."""
        if schedule != NORMAL and schedule not in self.names:
            raise ScheduleError("That schedule no longer exists")

    def name(self, schedule: str) -> str:
        """Display name."""
        return NORMAL_NAME if schedule == NORMAL else self.names[schedule]

    def find(self, name: str) -> str:
        """Schedule id for a display name (any case)."""
        wanted = name.strip().casefold()
        for sid in (NORMAL, *self.names):
            if self.name(sid).casefold() == wanted:
                return sid
        raise ScheduleError(f"There is no schedule called {name!r}")

    def running(self, climate: str) -> str:
        """The schedule a room is on."""
        use = self.exceptions.get(climate)
        return use.schedule if use else self.house.schedule

    def own(self, schedule: str, climate: str) -> bool:
        """Whether the room has its own times in the schedule."""
        return schedule == NORMAL or climate in self.rooms.get(schedule, {})

    def week(self, schedule: str, climate: str) -> Week | None:
        """The room's week in a schedule, following Normal where it has none."""
        own = self.rooms.get(schedule, {}).get(climate)
        return own if own is not None else self.normal.get(climate)

    def running_week(self, climate: str) -> Week | None:
        """The week the room should be heating to."""
        return self.week(self.running(climate), climate)

    # ----- editing --------------------------------------------------------------

    def set_week(self, schedule: str, climate: str, week: Week | None) -> None:
        """Set a room's times; None puts it back to As Normal."""
        self.require(schedule)
        if schedule == NORMAL:
            if week is None:
                raise ScheduleError("Normal needs times for every room")
            self.normal[climate] = week
        elif week is None:
            self.rooms[schedule].pop(climate, None)
        else:
            self.rooms[schedule][climate] = week

    def _clean_name(self, name: str, *, but: str | None = None) -> str:
        name = " ".join(name.split())
        if not name:
            raise ScheduleError("Give the schedule a name")
        if len(name) > MAX_NAME:
            raise ScheduleError(f"Keep the name to {MAX_NAME} characters")
        taken = {n.casefold() for sid, n in self.names.items() if sid != but}
        if name.casefold() in RESERVED_NAMES or name.casefold() in taken:
            raise ScheduleError(f"There is already a schedule called {name}")
        return name

    def create(
        self,
        name: str,
        *,
        source: str = NORMAL,
        shift: float = 0,
        shift_rooms: Iterable[str] | None = None,
        every_day: str | None = None,
    ) -> str:
        """Add a schedule made from another one; returns its id.

        ``shift`` warms or cools the copied blocks (in ``shift_rooms``, or every
        room) and ``every_day`` repeats one weekday all week. Rooms that come out
        the same as Normal are left As Normal.
        """
        self.require(source)
        name = self._clean_name(name)
        only = None if shift_rooms is None else set(shift_rooms)
        rooms: dict[str, Week] = {}
        for climate, normal in self.normal.items():
            week = self.week(source, climate)
            assert week is not None
            if every_day:
                week = {d: week[every_day] for d in DAYS}
            if shift and (only is None or climate in only):
                week = shift_week(week, shift)
            if week != normal:
                rooms[climate] = week
        sid = secrets.token_hex(4)
        self.names[sid] = name
        self.rooms[sid] = rooms
        return sid

    def rename(self, schedule: str, name: str) -> None:
        """Rename an alternative."""
        self.require(schedule)
        if schedule == NORMAL:
            raise ScheduleError("Normal can't be renamed")
        self.names[schedule] = self._clean_name(name, but=schedule)

    def delete(self, schedule: str) -> None:
        """Delete an alternative that isn't on or booked."""
        self.require(schedule)
        if schedule == NORMAL:
            raise ScheduleError("Normal can't be deleted")
        name = self.names[schedule]
        if self.house.schedule == schedule or any(
            use.schedule == schedule for use in self.exceptions.values()
        ):
            raise ScheduleError(f"{name} is on. Switch back before deleting it")
        if self.planned and self.planned.schedule == schedule:
            raise ScheduleError(f"{name} is planned. Cancel that before deleting it")
        del self.names[schedule]
        self.rooms.pop(schedule, None)

    # ----- switching ------------------------------------------------------------

    def use(
        self,
        schedule: str,
        *,
        climate: str | None = None,
        until: datetime | None = None,
    ) -> None:
        """Turn a schedule on for the house, or for one room.

        Turning one on for the house ends any single-room exceptions.
        """
        self.require(schedule)
        if climate is None:
            self.house = Use(schedule, None if schedule == NORMAL else until)
            self.exceptions.clear()
        elif schedule == self.house.schedule:
            self.exceptions.pop(climate, None)
        else:
            self.exceptions[climate] = Use(schedule, until)

    def plan(self, schedule: str, start: datetime, until: datetime | None) -> None:
        """Book a schedule for the house (replacing any earlier booking)."""
        self.require(schedule)
        if schedule == NORMAL:
            raise ScheduleError("Normal comes back by itself; plan another schedule")
        if until is not None and until <= start:
            raise ScheduleError("The last day is before the first")
        self.planned = Plan(schedule, until, start)

    def advance(self, now: datetime) -> None:
        """Apply everything that is due: ends first, then a booked start."""
        for climate, use in list(self.exceptions.items()):
            if use.until and use.until <= now:
                del self.exceptions[climate]
        if self.house.until and self.house.until <= now:
            self.use(NORMAL)
        plan = self.planned
        if plan and plan.start and plan.start <= now:
            self.planned = None
            if plan.until is None or plan.until > now:
                self.use(plan.schedule, until=plan.until)

    def next_change(self) -> datetime | None:
        """When ``advance`` next has something to do."""
        times = [self.house.until, *(u.until for u in self.exceptions.values())]
        if self.planned:
            times.append(self.planned.start)
        return min((t for t in times if t), default=None)


def shift_week(week: Week, by: float) -> Week:
    """Every heated block warmer (or cooler), within Tado's range; off stays off."""
    return {
        day: normalise_day(
            (s, e, None if t is None else min(SHIFT_MAX, max(SHIFT_MIN, t + by)))
            for s, e, t in week[day]
        )
        for day in DAYS
    }
