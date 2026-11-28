"""Read and write UI-managed schedule helpers.

Home Assistant has no service that writes a schedule helper. The helper UI
writes through the ``schedule/update`` websocket command, which wraps the
schedule integration's storage collection. This module finds that collection
behind the registered command, so helpers are created, updated and watched
through the collection's own public methods (``async_create_item``,
``async_update_item``, ``async_add_change_set_listener``). Validation, storage
and entity updates are exactly what the helper UI does.

This depends on the shape of a core internal, so the lookup is isolated here,
fails with a clear error, and is covered by tests against real Home Assistant.
"""

from __future__ import annotations

import logging
from collections.abc import Callable
from typing import Any

from homeassistant.components.websocket_api import DOMAIN as WS_DOMAIN
from homeassistant.core import HomeAssistant
from homeassistant.helpers.collection import (
    CHANGE_ADDED,
    CHANGE_REMOVED,
    CHANGE_UPDATED,
    CollectionChange,
    StorageCollection,
)

_LOGGER = logging.getLogger(__name__)

CHANGE_TYPES = (CHANGE_ADDED, CHANGE_UPDATED, CHANGE_REMOVED)


class HelperStoreError(RuntimeError):
    """The schedule helper store cannot be reached."""


def _unwrap(handler: Any) -> Any:
    seen = 0
    while handler is not None and seen < 10:
        owner = getattr(handler, "__self__", None)
        if owner is not None and hasattr(owner, "storage_collection"):
            return owner.storage_collection
        handler = getattr(handler, "__wrapped__", None)
        seen += 1
    return None


def get_schedule_collection(hass: HomeAssistant) -> StorageCollection:
    """Return the schedule integration's storage collection."""
    handlers = hass.data.get(WS_DOMAIN) or {}
    for command in ("schedule/update", "schedule/list", "schedule/create"):
        entry = handlers.get(command)
        if not entry:
            continue
        handler = entry[0] if isinstance(entry, tuple) else entry
        collection = _unwrap(handler)
        if isinstance(collection, StorageCollection):
            return collection
    raise HelperStoreError(
        "Could not reach the schedule helper store. Check that the schedule "
        "integration is loaded; a Home Assistant update may have changed it."
    )


class HelperStore:
    """Thin wrapper over the schedule storage collection."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._collection = get_schedule_collection(hass)

    def get(self, helper_id: str) -> dict[str, Any] | None:
        """Current stored item, or None."""
        item = self._collection.data.get(helper_id)
        return dict(item) if item is not None else None

    async def async_create(
        self, helper_id: str, name: str, icon: str, days: dict[str, list]
    ) -> dict[str, Any]:
        """Create a helper with a fixed id, then give it its display name.

        The collection derives the id (and so the entity_id) from the name, so
        the item is created under the id and renamed afterwards.
        """
        item = await self._collection.async_create_item(
            {"name": helper_id, "icon": icon, **days}
        )
        if item["id"] != helper_id:
            _LOGGER.warning(
                "Schedule helper created as %s, not %s", item["id"], helper_id
            )
        return await self.async_update(item["id"], name, icon, days)

    async def async_update(
        self, helper_id: str, name: str, icon: str | None, days: dict[str, list]
    ) -> dict[str, Any]:
        """Replace a helper's days (the collection validates the whole item)."""
        data: dict[str, Any] = {"name": name, **days}
        if icon:
            data["icon"] = icon
        return await self._collection.async_update_item(helper_id, data)

    def listen(
        self, callback: Callable[[str, str, dict[str, Any]], Any]
    ) -> Callable[[], None]:
        """Call ``callback(change_type, item_id, item)`` on every helper change."""

        async def _changed(changes: list[CollectionChange]) -> None:
            for change in changes:
                await callback(change.change_type, change.item_id, dict(change.item))

        return self._collection.async_add_change_set_listener(_changed)
