"""Config flow, options and frontend registration."""

from __future__ import annotations

from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.tado_hijack_schedules.const import DOMAIN, FRONTEND_URL

from .conftest import CLIMATE, FakeHijack


async def test_flow_aborts_without_hijack(hass: HomeAssistant) -> None:
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "hijack_missing"


async def test_flow_creates_entry(
    hass: HomeAssistant, hijack: FakeHijack, monkeypatch
) -> None:
    monkeypatch.setattr(
        hass.config_entries,
        "async_loaded_entries",
        lambda domain: [object()] if domain == "tado_hijack" else [],
    )
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {"zones": [CLIMATE], "timetable_mode": "seven_day"}
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["options"]["zones"] == [CLIMATE]


async def test_card_is_served(
    hass: HomeAssistant, integration: MockConfigEntry, hass_client
) -> None:
    client = await hass_client()
    resp = await client.get(FRONTEND_URL)
    assert resp.status == 200
    assert "tado-hijack-schedule-card" in await resp.text()


async def test_status_sensor_named_by_room_without_duplicate_device(
    hass: HomeAssistant, integration: MockConfigEntry
) -> None:
    from homeassistant.helpers import device_registry as dr

    state = hass.states.get("sensor.winnies_room_schedule_sync")
    assert state is not None
    assert state.name.endswith("schedule sync")
    assert not dr.async_entries_for_config_entry(
        dr.async_get(hass), integration.entry_id
    )
