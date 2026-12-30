"""The heating schedule that is on, as a select."""

from __future__ import annotations

from typing import Any

from homeassistant.components.select import SelectEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import ScheduleConfigEntry
from .const import SIGNAL_STATUS
from .model import ScheduleError
from .profiles import NORMAL
from .switcher import Switcher


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ScheduleConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add the house's schedule select."""
    async_add_entities([ScheduleSelect(entry, entry.runtime_data.schedules)])


class ScheduleSelect(SelectEntity):
    """Shows and changes the schedule the house is on."""

    _attr_has_entity_name = False
    _attr_translation_key = "schedule"
    _attr_name = "Heating schedule"
    _attr_should_poll = False

    def __init__(self, entry: ScheduleConfigEntry, schedules: Switcher) -> None:
        self._schedules = schedules
        self._attr_unique_id = f"{entry.entry_id}_schedule"
        self.entity_id = "select.heating_schedule"

    async def async_added_to_hass(self) -> None:
        """Follow changes."""

        @callback
        def _changed(climate: str) -> None:
            if not climate:
                self.async_write_ha_state()

        self.async_on_remove(
            async_dispatcher_connect(self.hass, SIGNAL_STATUS, _changed)
        )

    @property
    def options(self) -> list[str]:
        """Every schedule's name."""
        book = self._schedules.book
        return [book.name(sid) for sid in (NORMAL, *book.names)]

    @property
    def current_option(self) -> str:
        """The schedule that is on for the house."""
        book = self._schedules.book
        return book.name(book.house.schedule)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """When it ends, single-room exceptions and what is planned."""
        book = self._schedules.book
        plan = book.planned
        return {
            "until": book.house.to_json()["until"],
            "exceptions": {
                climate: book.name(use.schedule)
                for climate, use in book.exceptions.items()
            },
            "planned": {**plan.to_json(), "schedule": book.name(plan.schedule)}
            if plan
            else None,
        }

    async def async_select_option(self, option: str) -> None:
        """Turn a schedule on until something else is chosen."""
        try:
            await self._schedules.async_use(
                self._schedules.book.find(option), wait=True
            )
        except ScheduleError as err:
            raise HomeAssistantError(str(err)) from err
