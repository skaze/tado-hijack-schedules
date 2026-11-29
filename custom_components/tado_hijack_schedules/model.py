"""Pure week model shared by the sync engine and the websocket API.

No Home Assistant imports, so the conversions can be unit-tested in isolation.

A *week* maps each weekday to a list of blocks. A block is
``(start_minute, end_minute, temperature_or_None)``; ``None`` means heating
off. Every day is normalised: blocks are sorted, contiguous, cover 0..1440 and
adjacent blocks with the same temperature are merged. Two weeks are equal when
the heating they produce is equal, whatever block structure they came from.
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from typing import Any

DAYS: tuple[str, ...] = (
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
)
WEEKDAYS: tuple[str, ...] = DAYS[:5]
DAY_MINUTES = 1440

# Tado plan keys and the weekdays they cover.
TADO_DAY_GROUPS: dict[str, tuple[str, ...]] = {
    "monday_to_sunday": DAYS,
    "monday_to_friday": WEEKDAYS,
    **{day: (day,) for day in DAYS},
}

TIMETABLE_ONE_DAY = "one_day"
TIMETABLE_THREE_DAY = "three_day"
TIMETABLE_SEVEN_DAY = "seven_day"

Block = tuple[int, int, float | None]
Day = tuple[Block, ...]
Week = dict[str, Day]


class ScheduleError(ValueError):
    """A plan or helper cannot be converted to a valid week."""


def parse_hhmm(value: str, *, is_end: bool = False) -> int:
    """Parse ``HH:MM`` or ``HH:MM:SS`` to minutes; an end of 00:00 or 24:00 is 1440."""
    try:
        parts = str(value).split(":")
        hours, minutes = int(parts[0]), int(parts[1])
        seconds = int(float(parts[2])) if len(parts) > 2 else 0
    except (IndexError, ValueError) as err:
        raise ScheduleError(f"Invalid time {value!r}") from err
    if (hours, minutes, seconds) == (23, 59, 59):
        return DAY_MINUTES  # time.max serialised as 23:59:59
    if seconds:
        raise ScheduleError(f"Seconds are not supported: {value!r}")
    total = hours * 60 + minutes
    if is_end and total == 0:
        return DAY_MINUTES
    if not 0 <= total <= DAY_MINUTES or minutes > 59:
        raise ScheduleError(f"Invalid time {value!r}")
    return total


def fmt_hhmm(minutes: int) -> str:
    """Format minutes as ``HH:MM`` with 1440 as ``00:00`` (Tado's end of day)."""
    minutes %= DAY_MINUTES
    return f"{minutes // 60:02d}:{minutes % 60:02d}"


def fmt_helper_time(minutes: int) -> str:
    """Format minutes for a schedule helper (``HH:MM:SS``, 1440 as 24:00:00)."""
    if minutes == DAY_MINUTES:
        return "24:00:00"
    return f"{minutes // 60:02d}:{minutes % 60:02d}:00"


def _temp(value: Any) -> float | None:
    if value is None:
        return None
    try:
        return round(float(value), 1)
    except (TypeError, ValueError) as err:
        raise ScheduleError(f"Invalid temperature {value!r}") from err


def normalise_day(blocks: Iterable[Block]) -> Day:
    """Sort, validate and merge one day's blocks into a full 0..1440 cover."""
    ordered = sorted(
        ((int(s), int(e), _temp(t)) for s, e, t in blocks), key=lambda b: b[0]
    )
    out: list[Block] = []
    cursor = 0
    for start, end, temp in ordered:
        if end <= start:
            raise ScheduleError(f"Block {fmt_hhmm(start)}-{fmt_hhmm(end)} is empty")
        if start < cursor:
            raise ScheduleError(f"Blocks overlap at {fmt_hhmm(start)}")
        if start > cursor:
            out.append((cursor, start, None))
        out.append((start, end, temp))
        cursor = end
    if cursor > DAY_MINUTES:
        raise ScheduleError("Day runs past midnight")
    if cursor < DAY_MINUTES:
        out.append((cursor, DAY_MINUTES, None))
    merged: list[Block] = []
    for block in out:
        if merged and merged[-1][2] == block[2]:
            merged[-1] = (merged[-1][0], block[1], block[2])
        else:
            merged.append(block)
    return tuple(merged)


def week_from_tado_plan(plan: Mapping[str, Any]) -> Week:
    """Expand a Tado Hijack ``plan`` attribute to a normalised seven-day week."""
    if not isinstance(plan, Mapping) or not plan:
        raise ScheduleError("Tado plan is empty")
    week: dict[str, Day] = {}
    for key, raw_blocks in plan.items():
        days = TADO_DAY_GROUPS.get(key)
        if days is None:
            raise ScheduleError(f"Unknown plan day {key!r}")
        blocks: list[Block] = []
        for raw in raw_blocks or []:
            start = parse_hhmm(raw["start"])
            end = parse_hhmm(raw["end"], is_end=True)
            off = str(raw.get("power", "ON")).upper() == "OFF"
            temp = None if off else _temp(raw.get("temperature"))
            if not off and temp is None:
                raise ScheduleError(f"{key} block {raw['start']} has no temperature")
            blocks.append((start, end, temp))
        day = normalise_day(blocks)
        for d in days:
            week[d] = day
    missing = [d for d in DAYS if d not in week]
    if missing:
        raise ScheduleError(f"Tado plan has no blocks for {', '.join(missing)}")
    return week


def week_from_helper(item: Mapping[str, Any], temp_key: str = "temperature") -> Week:
    """Read a schedule helper item: ranges carry ``data.temperature``, gaps are off."""
    week: dict[str, Day] = {}
    for day in DAYS:
        blocks: list[Block] = []
        for rng in item.get(day) or []:
            data = rng.get("data") or {}
            if temp_key not in data:
                raise ScheduleError(
                    f"{day.capitalize()} {str(rng.get('from'))[:5]} has no "
                    f"{temp_key}; set one in the card or helper"
                )
            blocks.append(
                (
                    parse_hhmm(rng["from"]),
                    parse_hhmm(rng["to"], is_end=True),
                    _temp(data[temp_key]),
                )
            )
        week[day] = normalise_day(blocks)
    return week


def helper_days_from_week(week: Week, temp_key: str = "temperature") -> dict[str, list]:
    """Schedule helper day lists for a week (off blocks become gaps)."""
    return {
        day: [
            {
                "from": fmt_helper_time(start),
                "to": fmt_helper_time(end),
                "data": {temp_key: temp},
            }
            for start, end, temp in week[day]
            if temp is not None
        ]
        for day in DAYS
    }


def tado_blocks(day: Day) -> list[dict[str, Any]]:
    """Blocks in the shape ``tado_hijack.set_schedule`` accepts."""
    out: list[dict[str, Any]] = []
    for start, end, temp in day:
        block: dict[str, Any] = {"start": fmt_hhmm(start), "end": fmt_hhmm(end)}
        if temp is None:
            block["power"] = "OFF"
        else:
            block["temperature"] = int(temp) if float(temp).is_integer() else temp
        out.append(block)
    return out


def week_from_json(raw: Mapping[str, Any]) -> Week:
    """Parse the card's ``{day: [[start, end, temp|null], ...]}`` format."""
    week: dict[str, Day] = {}
    for day in DAYS:
        if day not in raw:
            raise ScheduleError(f"Missing {day}")
        week[day] = normalise_day((int(b[0]), int(b[1]), b[2]) for b in raw[day])
    return week


def week_to_json(week: Week) -> dict[str, list[list]]:
    """Serialise a week for storage and the websocket API."""
    return {day: [[s, e, t] for s, e, t in week[day]] for day in DAYS}


@dataclass(frozen=True)
class TadoWrite:
    """One ``tado_hijack.set_schedule`` call."""

    timetable: str
    days: tuple[str, ...]  # empty for one_day
    blocks: tuple[dict[str, Any], ...]
    activate: bool = False

    def service_data(self, entity_id: str) -> dict[str, Any]:
        """Service data for the call."""
        data: dict[str, Any] = {
            "entity_id": entity_id,
            "timetable": self.timetable,
            "blocks": list(self.blocks),
        }
        if self.days:
            data["days"] = list(self.days)
        if self.activate:
            data["activate"] = True
        return data


def best_timetable(week: Week) -> str:
    """Simplest Tado timetable that represents the week exactly."""
    if all(week[d] == week["monday"] for d in DAYS):
        return TIMETABLE_ONE_DAY
    if all(week[d] == week["monday"] for d in WEEKDAYS):
        return TIMETABLE_THREE_DAY
    return TIMETABLE_SEVEN_DAY


# Editing layouts use Tado's timetable names: how the card groups days while
# editing. Independent of the timetable Tado actually runs.
LAYOUTS: tuple[str, ...] = (
    TIMETABLE_ONE_DAY,
    TIMETABLE_THREE_DAY,
    TIMETABLE_SEVEN_DAY,
)
LAYOUT_GROUPS: dict[str, tuple[tuple[str, ...], ...]] = {
    TIMETABLE_ONE_DAY: (DAYS,),
    TIMETABLE_THREE_DAY: (WEEKDAYS, ("saturday",), ("sunday",)),
    TIMETABLE_SEVEN_DAY: tuple((d,) for d in DAYS),
}


def layout_fits(week: Week, layout: str) -> bool:
    """True when every day in each of the layout's groups is identical."""
    return all(
        all(week[d] == week[group[0]] for d in group) for group in LAYOUT_GROUPS[layout]
    )


def plan_writes(
    target: Week,
    current: Week | None,
    current_timetable: str | None,
    timetable_mode: str = TIMETABLE_SEVEN_DAY,
) -> list[TadoWrite]:
    """Work out the fewest set_schedule calls that make Tado equal ``target``.

    ``timetable_mode`` is ``seven_day`` (always write per weekday) or ``auto``
    (use the simplest timetable that represents the week). When the target
    timetable is already active only changed days are written; otherwise the
    whole week is written and the last call activates the timetable.
    """
    timetable = (
        best_timetable(target) if timetable_mode == "auto" else TIMETABLE_SEVEN_DAY
    )
    if timetable == TIMETABLE_ONE_DAY:
        groups: list[tuple[tuple[str, ...], Day]] = [((), target["monday"])]
        covers = {(): DAYS}
    elif timetable == TIMETABLE_THREE_DAY:
        groups = [
            (("monday_to_friday",), target["monday"]),
            (("saturday",), target["saturday"]),
            (("sunday",), target["sunday"]),
        ]
        covers = {
            ("monday_to_friday",): WEEKDAYS,
            ("saturday",): ("saturday",),
            ("sunday",): ("sunday",),
        }
    else:
        groups = [((d,), target[d]) for d in DAYS]
        covers = {(d,): (d,) for d in DAYS}

    switching = current is None or current_timetable != timetable
    if not switching:
        assert current is not None
        groups = [
            (key, day)
            for key, day in groups
            if any(current[d] != target[d] for d in covers[key])
        ]
    if not groups:
        return []

    # Per-weekday writes with identical blocks share one call.
    if timetable == TIMETABLE_SEVEN_DAY:
        merged: dict[Day, list[str]] = {}
        for key, day in groups:
            merged.setdefault(day, []).extend(key)
        groups = [(tuple(days), day) for day, days in merged.items()]

    writes = [TadoWrite(timetable, key, tuple(tado_blocks(day))) for key, day in groups]
    if switching:
        last = writes[-1]
        writes[-1] = TadoWrite(last.timetable, last.days, last.blocks, activate=True)
    return writes


def changed_days(a: Week | None, b: Week | None) -> list[str]:
    """Weekdays whose heating differs between two weeks."""
    if a is None or b is None:
        return list(DAYS)
    return [d for d in DAYS if a[d] != b[d]]
