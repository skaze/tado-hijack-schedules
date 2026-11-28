"""Constants for Tado Hijack Schedules."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "tado_hijack_schedules"
HIJACK_DOMAIN: Final = "tado_hijack"

CONF_ZONES: Final = "zones"
CONF_TIMETABLE_MODE: Final = "timetable_mode"
CONF_DEBOUNCE: Final = "debounce_seconds"
CONF_CONFIRM_TIMEOUT: Final = "confirm_timeout_seconds"

TIMETABLE_MODES: Final = ("seven_day", "auto")
DEFAULT_TIMETABLE_MODE: Final = "seven_day"
DEFAULT_DEBOUNCE: Final = 5
DEFAULT_CONFIRM_TIMEOUT: Final = 90

HELPER_PREFIX: Final = "heating_"
HELPER_ICON: Final = "mdi:radiator"
TEMP_KEY: Final = "temperature"

STORAGE_KEY: Final = DOMAIN
STORAGE_VERSION: Final = 1

EVENT: Final = f"{DOMAIN}_event"
SIGNAL_STATUS: Final = f"{DOMAIN}_status"

# Sync status values (also the status sensor's enum options).
STATUS_IN_SYNC: Final = "in_sync"
STATUS_PENDING: Final = "pending"
STATUS_PUSHING: Final = "pushing"
STATUS_CONFLICT: Final = "conflict"
STATUS_ERROR: Final = "error"
STATUS_WAITING: Final = "waiting_for_tado"
STATUSES: Final = (
    STATUS_IN_SYNC,
    STATUS_PENDING,
    STATUS_PUSHING,
    STATUS_CONFLICT,
    STATUS_ERROR,
    STATUS_WAITING,
)

SERVICE_SYNC: Final = "sync_zone"
FRONTEND_URL: Final = f"/{DOMAIN}/heating-schedule-card.js"
