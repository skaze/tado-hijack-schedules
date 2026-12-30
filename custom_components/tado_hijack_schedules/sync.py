"""Two-way sync between a schedule helper and a Tado zone's weekly plan.

For each zone the engine keeps ``last_synced``: the week both sides agreed on
after the last successful sync. Whenever either side changes it compares
three weeks:

- helper changed, Tado unchanged: push the helper to Tado.
- Tado changed (Tado app, other automations), helper unchanged: pull Tado
  into the helper.
- both changed and they differ: conflict. The helper (HA) wins, it is pushed,
  and a notification is raised.

Turning on another named schedule replaces the helper's week. Until Tado holds
that week the zone is ``switching``: the helper is pushed whatever Tado says, so
a half-sent switch is never read as an edit made in Tado.

Echoes cannot loop. A pull sets ``last_synced`` before writing the helper, so
the helper change it causes compares equal and is ignored. A push only
finishes when Hijack's cached plan equals the target.
"""

from __future__ import annotations

import asyncio
import logging
from collections.abc import Callable
from datetime import datetime, timedelta
from typing import Any

from homeassistant.components import persistent_notification
from homeassistant.const import ATTR_ENTITY_ID
from homeassistant.core import Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_call_later, async_track_state_change_event
from homeassistant.util import dt as dt_util

from .const import (
    DOMAIN,
    EVENT,
    HELPER_ICON,
    HIJACK_DOMAIN,
    SIGNAL_STATUS,
    STATUS_CONFLICT,
    STATUS_ERROR,
    STATUS_IN_SYNC,
    STATUS_PENDING,
    STATUS_PUSHING,
    STATUS_WAITING,
    TEMP_KEY,
)
from .early import EarlyStartLog
from .helper_store import HelperStore
from .model import (
    ScheduleError,
    Week,
    changed_days,
    helper_days_from_week,
    plan_writes,
    week_from_helper,
    week_from_tado_plan,
)
from .zones import Zone

_LOGGER = logging.getLogger(__name__)

# How long to wait for Hijack to re-read a plan before switching anyway.
REFRESH_TIMEOUT = 45
# Hijack shows a write before Tado accepts it and puts a refused day back. For
# this long after a switch, a day going back to its old blocks is a refusal.
REFUSAL_WINDOW = timedelta(hours=1)
# Refused days come back one at a time, so don't send again until they settle.
REFUSAL_RETRY = timedelta(minutes=15)


class ZoneSync:
    """Sync engine for one zone."""

    def __init__(
        self,
        hass: HomeAssistant,
        zone: Zone,
        helpers: HelperStore,
        *,
        last_synced: Week | None,
        save: Callable[[], None],
        timetable_mode: str,
        debounce: float,
        confirm_timeout: float,
        wanted: Callable[[], Week | None] = lambda: None,
        on_week: Callable[[Week], None] = lambda _week: None,
    ) -> None:
        self.hass = hass
        self.zone = zone
        self._helpers = helpers
        self.last_synced = last_synced
        self._save = save
        self._mode = timetable_mode
        self._debounce = debounce
        self._confirm_timeout = confirm_timeout
        self._wanted = wanted  # the week of the schedule that is on
        self._on_week = on_week  # told when a pull changes that week

        self.status = STATUS_PENDING
        self.message: str | None = None
        self.last_push: datetime | None = None
        self.last_pull: datetime | None = None
        # Card editing layout (a model.LAYOUTS value); None = follow the week.
        self.layout: str | None = None
        # What Tado's Early Start has been seen doing in this zone.
        self.early = EarlyStartLog()
        # A schedule was turned on and Tado doesn't hold its week yet (stored).
        self.switching = False
        # Between asking for a switch and the helper holding the new week.
        self._apply_queued = False
        self._before_switch: tuple[Week, datetime] | None = None
        self._refused_at: datetime | None = None

        self._lock = asyncio.Lock()
        self._push_target: Week | None = None
        self._confirmed = asyncio.Event()
        self._writing_helper = False
        self._cancel_debounce: Callable[[], None] | None = None
        self._unsubs: list[Callable[[], None]] = []
        self._tasks: set[asyncio.Task] = set()
        self._error_notice = False

    # ----- reading both sides -------------------------------------------------

    @property
    def friendly_name(self) -> str:
        """Zone display name (from the climate entity)."""
        state = self.hass.states.get(self.zone.climate)
        if state and state.attributes.get("friendly_name"):
            return str(state.attributes["friendly_name"])
        return self.zone.climate.split(".", 1)[1].replace("_", " ").title()

    def tado_state(self) -> tuple[Week | None, str | None]:
        """Hijack's cached plan for the zone and its active timetable."""
        state = self.hass.states.get(self.zone.calendar)
        if state is None or not state.attributes.get("plan"):
            return None, None
        try:
            week = week_from_tado_plan(state.attributes["plan"])
        except ScheduleError as err:
            _LOGGER.warning("%s: unreadable Tado plan: %s", self.zone.climate, err)
            return None, None
        return week, state.attributes.get("timetable")

    def helper_week(self) -> Week | None:
        """Current helper week (raises ScheduleError if the helper is invalid)."""
        item = self._helpers.get(self.zone.helper_id)
        if item is None:
            return None
        return week_from_helper(item, TEMP_KEY)

    @callback
    def notify_changed(self) -> None:
        """Tell subscribers (status sensor, card) that something changed."""
        async_dispatcher_send(self.hass, SIGNAL_STATUS, self.zone.climate)

    def helper_entity_id(self) -> str:
        """Entity id of the helper (from the registry, falling back to the hint)."""
        entity_id = er.async_get(self.hass).async_get_entity_id(
            "schedule", "schedule", self.zone.helper_id
        )
        return entity_id or self.zone.helper_entity_hint

    # ----- lifecycle ----------------------------------------------------------

    async def async_start(self) -> None:
        """Link or create the helper, then start watching Tado."""
        self._unsubs.append(
            async_track_state_change_event(
                self.hass, [self.zone.calendar], self._calendar_changed
            )
        )
        if self.switching:
            # Stopped part-way through a switch: the helper may be the old week.
            await self._run(self._apply)
            return
        await self._run(self._initial_link)

    async def async_stop(self) -> None:
        """Stop listening and cancel pending work."""
        if self._cancel_debounce:
            self._cancel_debounce()
            self._cancel_debounce = None
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        for task in list(self._tasks):
            task.cancel()

    async def _initial_link(self) -> None:
        tado, _ = self.tado_state()
        if self._helpers.get(self.zone.helper_id) is None:
            if tado is None:
                self._set_status(STATUS_WAITING, "No Tado plan cached yet; fetch it.")
                return
            await self._write_helper(tado, create=True)
            self.last_synced = tado
            self._save()
            self._on_week(tado)
            self._fire("created", days=[])
            self._set_status(STATUS_IN_SYNC, "Helper created from the Tado plan.")
            return
        if self.last_synced is None:
            try:
                helper = self.helper_week()
            except ScheduleError as err:
                self._set_status(STATUS_ERROR, str(err))
                return
            if tado is None:
                self._set_status(STATUS_WAITING, "No Tado plan cached yet; fetch it.")
                return
            if helper != tado:
                # First link to an existing helper: keep the heating as it is.
                await self._write_helper(tado)
                self._notify(
                    "linked",
                    f"{self.friendly_name}: the existing helper differed from Tado "
                    "and was replaced with the Tado plan.",
                )
            self.last_synced = tado
            self._save()
            self._on_week(tado)
            self._set_status(STATUS_IN_SYNC, None)
            return
        await self._reconcile("start")

    # ----- switching schedules ------------------------------------------------

    @property
    def writing_helper(self) -> bool:
        """The helper change being reported is the engine's own."""
        return self._writing_helper

    @property
    def apply_queued(self) -> bool:
        """A switch is waiting to write the helper."""
        return self._apply_queued

    @callback
    def mark_switching(self) -> None:
        """Note a switch before it is stored, so a restart finishes it."""
        self.switching = True
        self._apply_queued = True
        self._set_status(STATUS_PENDING, "Waiting to send to Tado.")

    @callback
    def async_apply(self) -> None:
        """Put the schedule that is on into the helper and send it to Tado."""
        self._spawn(self._run(self._apply))

    async def _apply(self) -> None:
        week = self._wanted()
        self._apply_queued = False
        if self._cancel_debounce:
            self._cancel_debounce()
            self._cancel_debounce = None
        if week is None:
            self.switching = False
            await self._initial_link()
            return
        before = self.tado_state()[0] or self.last_synced
        self._before_switch = (before, dt_util.utcnow()) if before else None
        self._refused_at = None
        exists = self._helpers.get(self.zone.helper_id) is not None
        await self._write_helper(week, create=not exists)
        await self._reconcile("switch")

    async def async_refresh(self) -> None:
        """Re-read the plan from Tado and take in any edit made there."""

        async def _do() -> None:
            if self.zone.fetch_button:
                await self._fetch_plan()
            await self._reconcile("refresh")

        await self._run(_do)

    async def _fetch_plan(self) -> None:
        def stamp() -> Any:
            state = self.hass.states.get(self.zone.calendar)
            return state.attributes.get("updated_at") if state else None

        before, fetched = stamp(), asyncio.Event()

        @callback
        def _changed(_event: Event[EventStateChangedData]) -> None:
            if stamp() != before:
                fetched.set()

        unsub = async_track_state_change_event(
            self.hass, [self.zone.calendar], _changed
        )
        try:
            await self.hass.services.async_call(
                "button",
                "press",
                {ATTR_ENTITY_ID: self.zone.fetch_button},
                blocking=True,
            )
            await asyncio.wait_for(fetched.wait(), REFRESH_TIMEOUT)
        except TimeoutError:
            _LOGGER.warning(
                "%s: Tado plan was not re-read in time; using the cached one",
                self.zone.climate,
            )
        finally:
            unsub()

    def _backing_off(self) -> bool:
        """Tado refused a switch moments ago."""
        return (
            self._refused_at is not None
            and dt_util.utcnow() - self._refused_at < REFUSAL_RETRY
        )

    def _refused(self, tado: Week, helper: Week) -> bool:
        """Tado went back to the week before the switch, in whole or in part."""
        if self._before_switch is None or self.last_synced != helper:
            return False
        before, when = self._before_switch
        if dt_util.utcnow() - when > REFUSAL_WINDOW:
            return False
        return all(tado[d] == before[d] for d in changed_days(tado, helper))

    # ----- triggers -----------------------------------------------------------

    @callback
    def helper_changed(self, change_type: str) -> None:
        """The helper was edited (card, helper UI, or another integration)."""
        if self._writing_helper:
            return
        if change_type == "removed":
            self._set_status(
                STATUS_ERROR, "Helper was deleted. Run sync_zone to recreate."
            )
            return
        if self._cancel_debounce:
            self._cancel_debounce()
        self._set_status(STATUS_PENDING, "Waiting to send to Tado.")

        @callback
        def _fire(_now: Any) -> None:
            self._cancel_debounce = None
            self._spawn(self._run(self._reconcile, "helper"))

        self._cancel_debounce = async_call_later(self.hass, self._debounce, _fire)

    @callback
    def _calendar_changed(self, event: Event[EventStateChangedData]) -> None:
        tado, _ = self.tado_state()
        if tado is None:
            return
        if self._push_target is not None:
            if tado == self._push_target:
                self._confirmed.set()
            return
        if (
            self.last_synced is not None
            and tado == self.last_synced
            and self.status == STATUS_IN_SYNC
        ):
            return
        self._spawn(self._run(self._reconcile, "tado"))

    async def async_force(self, direction: str) -> None:
        """Service: pull (Tado to helper), push (helper to Tado) or reconcile."""

        async def _do() -> None:
            tado, _ = self.tado_state()
            if direction == "pull":
                if tado is None:
                    raise ScheduleError("No Tado plan cached; fetch it first.")
                await self._pull(
                    tado, created=self._helpers.get(self.zone.helper_id) is None
                )
                self.switching = False
                self._save()
            elif direction == "push":
                helper = self.helper_week()
                if helper is None:
                    raise ScheduleError("Helper does not exist; pull first.")
                await self._push(helper)
            else:
                await self._reconcile("service")

        await self._run(_do, raise_errors=True)

    # ----- core ---------------------------------------------------------------

    async def _run(
        self, func: Callable, *args: Any, raise_errors: bool = False
    ) -> None:
        async with self._lock:
            try:
                await func(*args)
            except ScheduleError as err:
                self._set_status(STATUS_ERROR, str(err))
                if raise_errors:
                    raise
            except Exception as err:
                _LOGGER.exception("%s: sync failed", self.zone.climate)
                self._set_status(STATUS_ERROR, f"Sync failed: {err}")
                self._notify("error", f"{self.friendly_name}: sync failed: {err}")
                if raise_errors:
                    raise

    async def _reconcile(self, source: str) -> None:
        if self._apply_queued:
            return  # the switch about to run settles both sides
        tado, _ = self.tado_state()
        helper = self.helper_week()
        if helper is None:
            if tado is not None:
                await self._pull(tado, created=True)
            return
        if tado is None:
            self._set_status(STATUS_WAITING, "No Tado plan cached yet; fetch it.")
            return
        last = self.last_synced
        helper_changed = last is None or helper != last
        tado_changed = last is None or tado != last

        if helper == tado:
            if last != helper or self.switching:
                self.last_synced = helper
                self.switching = False
                self._save()
            self._set_status(STATUS_IN_SYNC, None)
        elif self._refused(tado, helper):
            # Keep the schedule here and send it again at the next chance.
            self.last_synced = tado
            self.switching = True
            self._refused_at = dt_util.utcnow()
            self._save()
            message = (
                "Tado refused part of the new schedule. It is sent again when the "
                "plan next changes, or run sync_zone with push."
            )
            self._notify("error", f"{self.friendly_name}: {message}")
            self._set_status(STATUS_ERROR, message)
        elif self.switching and source == "tado" and self._backing_off():
            self.last_synced = tado
            self._save()
        elif self.switching or (helper_changed and not tado_changed):
            await self._push(helper)
        elif tado_changed and not helper_changed:
            await self._pull(tado)
        else:
            days = changed_days(tado, helper)
            self._notify(
                "conflict",
                f"{self.friendly_name}: changed in both HA and Tado "
                f"({', '.join(d.capitalize() for d in days)}). HA's schedule was kept "
                "and sent to Tado.",
                days=days,
            )
            await self._push(helper, conflict=True)

    async def _pull(self, tado: Week, *, created: bool = False) -> None:
        days = changed_days(self.last_synced, tado)
        self.last_synced = tado  # before the write, so its echo is ignored
        self._save()
        await self._write_helper(tado, create=created)
        self._on_week(tado)
        self.last_pull = dt_util.utcnow()
        self._fire("pulled", days=days)
        self._set_status(STATUS_IN_SYNC, None)

    async def _push(self, target: Week, *, conflict: bool = False) -> None:
        tado, timetable = self.tado_state()
        writes = plan_writes(target, tado, timetable, self._mode)
        if not writes:
            self.last_synced = target
            self.switching = False
            self._save()
            self._set_status(STATUS_IN_SYNC, None)
            return
        days = changed_days(tado, target)
        self._push_target = target
        self._confirmed.clear()
        self._set_status(STATUS_PUSHING, f"Sending {len(writes)} change(s) to Tado.")
        try:
            for write in writes:
                await self.hass.services.async_call(
                    HIJACK_DOMAIN,
                    "set_schedule",
                    write.service_data(self.zone.climate),
                    blocking=True,
                )
            if not await self._await_confirm():
                raise ScheduleError(
                    "Tado did not confirm the new schedule. Check the zone in the "
                    "Tado app, then run sync_zone."
                )
        except ScheduleError as err:
            self._notify("error", f"{self.friendly_name}: {err}")
            raise
        finally:
            self._push_target = None
        self.last_synced = target
        self.switching = False
        self._save()
        self.last_push = dt_util.utcnow()
        self._fire("pushed", days=days, conflict=conflict, calls=len(writes))
        self._set_status(STATUS_IN_SYNC, None)

    async def _await_confirm(self) -> bool:
        tado, _ = self.tado_state()
        if tado == self._push_target:
            return True
        try:
            await asyncio.wait_for(self._confirmed.wait(), self._confirm_timeout)
            return True
        except TimeoutError:
            pass
        if not self.zone.fetch_button:
            return False
        await self.hass.services.async_call(
            "button", "press", {ATTR_ENTITY_ID: self.zone.fetch_button}, blocking=True
        )
        try:
            await asyncio.wait_for(self._confirmed.wait(), self._confirm_timeout)
            return True
        except TimeoutError:
            tado, _ = self.tado_state()
            return tado == self._push_target

    async def _write_helper(self, week: Week, *, create: bool = False) -> None:
        days = helper_days_from_week(week, TEMP_KEY)
        name = f"Heating {self.friendly_name}"
        self._writing_helper = True
        try:
            if create:
                await self._helpers.async_create(
                    self.zone.helper_id, name, HELPER_ICON, days
                )
            else:
                item = self._helpers.get(self.zone.helper_id) or {}
                await self._helpers.async_update(
                    self.zone.helper_id,
                    item.get("name", name),
                    item.get("icon", HELPER_ICON),
                    days,
                )
        finally:
            self._writing_helper = False

    # ----- output -------------------------------------------------------------

    def _spawn(self, coro: Any) -> None:
        task = self.hass.async_create_background_task(
            coro, f"{DOMAIN} {self.zone.climate}"
        )
        self._tasks.add(task)
        task.add_done_callback(self._tasks.discard)

    @callback
    def _set_status(self, status: str, message: str | None) -> None:
        self.status = status
        self.message = message
        if status == STATUS_IN_SYNC and self._error_notice:
            persistent_notification.async_dismiss(
                self.hass, f"{self._notification_id}_error"
            )
            self._error_notice = False
        async_dispatcher_send(self.hass, SIGNAL_STATUS, self.zone.climate)

    @property
    def _notification_id(self) -> str:
        return f"{DOMAIN}_{self.zone.zone_id}"

    @callback
    def _fire(self, kind: str, **data: Any) -> None:
        self.hass.bus.async_fire(
            EVENT,
            {
                "type": kind,
                "climate": self.zone.climate,
                "helper": self.helper_entity_id(),
                "zone": self.friendly_name,
                **data,
            },
        )

    @callback
    def _notify(self, kind: str, message: str, **data: Any) -> None:
        if kind in (STATUS_CONFLICT, STATUS_ERROR, "linked"):
            persistent_notification.async_create(
                self.hass,
                message,
                title="Heating schedule",
                notification_id=f"{self._notification_id}_{kind}",
            )
            if kind == STATUS_ERROR:
                self._error_notice = True
        self._fire(kind, message=message, **data)
