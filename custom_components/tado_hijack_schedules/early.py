"""Early Start: learn when Tado really starts heating ahead of a block.

Tado's Early Start heats before a block so the room reaches the block's
temperature on time, but Tado never says when it will start. The card
estimates it from each room's heat-up rate (degrees per hour). This module
watches what Tado actually does and learns that rate:

when Early Start is on and the room starts heating shortly before a block that
steps the temperature up, and nothing in the current block explains the
heating (the room is already at or above the current target, or the current
block is off), that moment is taken as Tado's early start for the coming block.

Pure functions first (tested without Home Assistant), then a small store.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date
from itertools import pairwise
from typing import Any

from .model import Day

DEFAULT_RATE = 1.5  # °C per hour before anything is learned; errs early
MIN_RATE, MAX_RATE = 0.3, 6.0
MAX_LEAD = 180  # minutes; never look further ahead than this
MIN_LEAD = 15  # shorter leads are more likely ordinary heating than Early Start
EWMA = 0.3  # weight of each observation (the first too) in the learned rate
KEEP_DAYS = 8  # observations older than this are dropped


@dataclass(frozen=True)
class StepUp:
    """A block whose target is above the block before it."""

    start: int  # minute of day
    target: float
    previous: float | None  # None = heating off before it


def step_ups(day: Day) -> list[StepUp]:
    """Blocks that start warmer than the block before them (off counts as coldest)."""
    out: list[StepUp] = []
    for prev, block in pairwise(day):
        target = block[2]
        if target is not None and (prev[2] is None or target > prev[2]):
            out.append(StepUp(block[0], target, prev[2]))
    return out


def detect_early_start(
    day: Day,
    minute: int,
    *,
    heating: bool,
    room: float | None,
) -> StepUp | None:
    """The step-up block Tado is warming up for at ``minute``, if that's what this is.

    ``heating`` is whether the radiator is heating now; ``room`` the room
    temperature. Heating counts as early start only when the current block
    does not explain it.
    """
    if not heating:
        return None
    current = next((b for b in day if b[0] <= minute < b[1]), None)
    if current is None:
        return None
    if current[2] is not None and (room is None or room < current[2]):
        return None  # heating towards the current block's own target
    for step in step_ups(day):
        lead = step.start - minute
        if MIN_LEAD <= lead <= MAX_LEAD:
            return step
    return None


def observed_rate(target: float, room: float, lead_minutes: int) -> float | None:
    """Heat-up rate implied by Tado starting ``lead_minutes`` early."""
    rise = target - room
    if rise <= 0 or lead_minutes < MIN_LEAD:
        return None
    return min(MAX_RATE, max(MIN_RATE, rise / (lead_minutes / 60)))


@dataclass
class EarlyStartLog:
    """What has been learned for one zone."""

    rate: float = DEFAULT_RATE
    samples: int = 0
    # {"date": "YYYY-MM-DD", "block": minute, "start": minute, "target": °C}
    observed: list[dict[str, Any]] = field(default_factory=list)

    def seen(self, day: date, block: int) -> bool:
        """True when a start for this block on this date is already recorded."""
        iso = day.isoformat()
        return any(o["date"] == iso and o["block"] == block for o in self.observed)

    def record(self, day: date, step: StepUp, minute: int, room: float | None) -> None:
        """Record Tado's real start for a block and fold it into the rate."""
        self.observed.append(
            {
                "date": day.isoformat(),
                "block": step.start,
                "start": minute,
                "target": step.target,
            }
        )
        lead = step.start - minute
        rate = observed_rate(step.target, room, lead) if room is not None else None
        if rate is not None:
            # Blend every observation in, starting from the default, so one odd
            # morning can't swing the estimate to an extreme.
            self.rate = round((1 - EWMA) * self.rate + EWMA * rate, 2)
            self.samples += 1
        self.prune(day)

    def prune(self, today: date) -> None:
        """Forget observations older than KEEP_DAYS."""
        self.observed = [
            o
            for o in self.observed
            if (today - date.fromisoformat(o["date"])).days < KEEP_DAYS
        ]

    def to_json(self) -> dict[str, Any]:
        """Storage form."""
        return {"rate": self.rate, "samples": self.samples, "observed": self.observed}

    @classmethod
    def from_json(cls, raw: dict[str, Any] | None) -> EarlyStartLog:
        """Load, tolerating missing or bad data."""
        if not isinstance(raw, dict):
            return cls()
        try:
            rate = min(MAX_RATE, max(MIN_RATE, float(raw.get("rate", DEFAULT_RATE))))
            samples = int(raw.get("samples", 0))
            entries = [o for o in raw.get("observed", []) if isinstance(o, dict)]
            # Drop starts recorded under an older, looser rule (too short a lead).
            kept = [o for o in entries if o["block"] - o["start"] >= MIN_LEAD]
            dropped = len(entries) - len(kept)
            if dropped and samples <= dropped:
                # Everything learned came from starts we no longer trust.
                rate, samples = DEFAULT_RATE, 0
            return cls(rate=rate, samples=samples, observed=kept)
        except (KeyError, TypeError, ValueError):
            return cls()
