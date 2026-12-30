"""Turns named schedules on and off, and keeps them in step with the helpers.

The helpers (and so Tado) always hold the schedule that is on. Edits made
anywhere, the Tado app included, therefore belong to that schedule, and are
copied into it as they arrive. A switch re-reads Tado first, so an edit made
there a minute ago is filed under the old schedule rather than lost.
"""

from __future__ import annotations

import asyncio
import logging
from collections.abc import Callable
from datetime import date, datetime, timedelta
from typing import TYPE_CHECKING, Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_track_point_in_time
from homeassistant.util import dt as dt_util

from .const import DOMAIN, EVENT, SIGNAL_STATUS, TEMP_KEY
from .model import ScheduleError, Week, helper_days_from_week
from .profiles import NORMAL, ScheduleBook

if TYPE_CHECKING:
    from . import ScheduleManager
    from .sync import ZoneSync

_LOGGER = logging.getLogger(__name__)


def _end_of(day: date) -> datetime:
    """Local midnight at the end of a day."""
    return dt_util.start_of_local_day(day + timedelta(days=1))


class Switcher:
    """The house's schedules, and the one that is on."""

    def __init__(
        self, hass: HomeAssistant, manager: ScheduleManager, stored: dict | None
    ) -> None:
        self.hass = hass
        self._manager = manager
        self.book = ScheduleBook.from_json(stored)
        self.switching_to: str | None = None  # name, while a switch is running
        self._lock = asyncio.Lock()
        self._cancel_timer: CALLBACK_TYPE | None = None
        self._tasks: set[asyncio.Task] = set()

    # ----- lifecycle ------------------------------------------------------------

    @callback
    def async_start(self) -> None:
        """File what the helpers hold, then follow the clock."""
        for sync in self._manager.syncs.values():
            self._take_helper(sync)
        self._arm()

    async def async_stop(self) -> None:
        """Stop the clock and any running switch."""
        for task in list(self._tasks):
            task.cancel()
        if self._tasks:
            await asyncio.wait(self._tasks)
        self._disarm()  # last: a cancelled switch sets the timer again

    @callback
    def _disarm(self) -> None:
        if self._cancel_timer:
            self._cancel_timer()
            self._cancel_timer = None

    @callback
    def _arm(self) -> None:
        self._disarm()
        when = self.book.next_change()
        if when is None:
            return

        @callback
        def _due(now: datetime) -> None:
            self._cancel_timer = None
            self._spawn(self._switch(lambda book: book.advance(now)))

        self._cancel_timer = async_track_point_in_time(
            self.hass, _due, max(when, dt_util.utcnow())
        )

    @callback
    def _spawn(self, coro: Any) -> None:
        task = self.hass.async_create_background_task(coro, f"{DOMAIN} switch")
        self._tasks.add(task)
        task.add_done_callback(self._tasks.discard)

    @callback
    def _changed(self) -> None:
        self._manager.schedule_save()
        async_dispatcher_send(self.hass, SIGNAL_STATUS, "")

    # ----- edits ----------------------------------------------------------------

    @callback
    def take_week(self, climate: str, week: Week) -> None:
        """File an edit made in Tado or a helper under the schedule that is on."""
        book = self.book
        running = book.running(climate)
        if climate not in book.normal and not book.rooms.get(running, {}).get(climate):
            # First sight of this room: whatever it runs is its Normal.
            book.set_week(NORMAL, climate, week)
        if book.week(running, climate) != week:
            book.set_week(running, climate, week)
        self._manager.schedule_save()

    @callback
    def helper_edited(self, sync: ZoneSync) -> None:
        """A helper changed outside the engine."""
        if not sync.apply_queued:
            self._take_helper(sync)

    @callback
    def _take_helper(self, sync: ZoneSync) -> None:
        try:
            week = sync.helper_week()
        except ScheduleError:
            return  # the zone shows the error; nothing is filed
        if week is not None:
            self.take_week(sync.zone.climate, week)

    async def async_set_week(
        self, climate: str, week: Week | None, schedule: str | None = None
    ) -> None:
        """Save a room's times in a schedule (None: As Normal).

        If that changes what the room is running, the helper gets it too and the
        sync sends it to Tado.
        """
        sync = self._manager.sync_for(climate)
        schedule = schedule or self.book.running(climate)
        self.book.require(schedule)
        helpers = self._manager.helpers
        assert helpers is not None
        item = helpers.get(sync.zone.helper_id)
        if item is None:
            raise ScheduleError(
                "The helper does not exist yet; fetch the Tado plan first"
            )
        self.book.set_week(schedule, climate, week)
        self._changed()
        running = self.book.running_week(climate)
        try:
            held = sync.helper_week()
        except ScheduleError:
            held = None
        if running is None or running == held or sync.apply_queued:
            return
        await helpers.async_update(
            sync.zone.helper_id,
            item.get("name", f"Heating {sync.friendly_name}"),
            item.get("icon"),
            helper_days_from_week(running, TEMP_KEY),
        )

    @callback
    def async_create(self, name: str, **how: Any) -> str:
        """Add a schedule made from another one."""
        schedule = self.book.create(name, **how)
        self._changed()
        return schedule

    @callback
    def async_rename(self, schedule: str, name: str) -> None:
        """Rename an alternative."""
        self.book.rename(schedule, name)
        self._changed()

    @callback
    def async_delete(self, schedule: str) -> None:
        """Delete an alternative that isn't in use."""
        self.book.delete(schedule)
        self._changed()

    # ----- switching --------------------------------------------------------------

    async def async_use(
        self,
        schedule: str,
        *,
        climate: str | None = None,
        first: date | None = None,
        last: date | None = None,
        wait: bool = False,
    ) -> None:
        """Turn a schedule on now, or book it from ``first``.

        It ends at the end of ``last``, or when something else is turned on.
        """
        self.book.require(schedule)
        if climate is not None:
            self._manager.sync_for(climate)
        today = dt_util.now().date()
        if last is not None and last < today:
            raise ScheduleError("The last day has already passed")
        until = _end_of(last) if last else None
        if first is not None and first > today:
            if climate is not None:
                raise ScheduleError("Only the whole house can be planned ahead")
            self.book.plan(schedule, dt_util.start_of_local_day(first), until)
            self._changed()
            self._arm()
            return
        change = self._switch(
            lambda book: book.use(schedule, climate=climate, until=until)
        )
        if wait:
            await change
        else:
            self._spawn(change)

    @callback
    def async_cancel_plan(self) -> None:
        """Drop the booked schedule."""
        self.book.planned = None
        self._changed()
        self._arm()

    def _moving(self, after: ScheduleBook) -> list[ZoneSync]:
        """Rooms whose week differs once ``after`` applies."""
        return [
            sync
            for climate, sync in self._manager.syncs.items()
            if self.book.running(climate) != after.running(climate)
            and self.book.running_week(climate) != after.running_week(climate)
        ]

    async def _switch(self, change: Callable[[ScheduleBook], None]) -> None:
        async with self._lock:
            after = self.book.copy()
            try:
                change(after)
            except ScheduleError as err:  # deleted while this waited
                _LOGGER.warning("Schedule not switched: %s", err)
                return
            moving = self._moving(after)
            self.switching_to = after.name(after.house.schedule)
            async_dispatcher_send(self.hass, SIGNAL_STATUS, "")
            try:
                # Pick up edits made in the Tado app while the old one was on.
                await asyncio.gather(*(sync.async_refresh() for sync in moving))
                # The book may have changed meanwhile: work from it as it is now.
                after = self.book.copy()
                change(after)
                moving = self._moving(after)
                before = self.book
                self.book = after
                for sync in moving:
                    sync.mark_switching()
                # Stored before any helper changes, so a crash can't mix them up.
                await self._manager.async_save_now()
                for sync in moving:
                    sync.async_apply()
            except ScheduleError as err:
                _LOGGER.warning("Schedule not switched: %s", err)
                return
            finally:
                self.switching_to = None
                self._arm()
                async_dispatcher_send(self.hass, SIGNAL_STATUS, "")
        self.hass.bus.async_fire(
            EVENT,
            {
                "type": "switched",
                "schedule": after.name(after.house.schedule),
                "previous": before.name(before.house.schedule),
                "until": after.house.to_json()["until"],
                "rooms": [sync.friendly_name for sync in moving],
            },
        )

    # ----- output -----------------------------------------------------------------

    def payload(self) -> dict[str, Any]:
        """The schedules, for the card."""
        book = self.book
        return {
            "list": [
                {"id": sid, "name": book.name(sid)} for sid in (NORMAL, *book.names)
            ],
            "active": book.house.schedule,
            "until": book.house.to_json()["until"],
            "exceptions": {c: use.to_json() for c, use in book.exceptions.items()},
            "planned": book.planned.to_json() if book.planned else None,
            "switching": self.switching_to,
        }
