import assert from "node:assert/strict";
import { test } from "node:test";

import { hhmm, isAway, parseTemp, sibling } from "./heat.ts";
import { tempColour, tempTextColour } from "./week.ts";

test("feeling scale: fill and text colours share the same steps", () => {
  assert.equal(tempColour(14), tempColour(12));
  assert.equal(tempTextColour(14), tempTextColour(12));
  assert.notEqual(tempColour(17), tempColour(18));
  assert.equal(tempColour(24), tempColour(30));
  assert.equal(tempTextColour(25), "#a3182c");
  assert.equal(tempTextColour(null), null);
});

test("parseTemp and hhmm", () => {
  assert.equal(parseTemp("17 °C"), 17);
  assert.equal(parseTemp("19.5 °C"), 19.5);
  assert.equal(parseTemp(""), null);
  assert.equal(hhmm("2026-12-12 16:00:00"), "16:00");
  assert.equal(hhmm(undefined), null);
});

test("isAway", () => {
  assert.equal(isAway({ entity_id: "sensor.tado_mode", state: "AWAY", attributes: {} }), true);
  assert.equal(isAway({ entity_id: "sensor.tado_mode", state: "HOME", attributes: {} }), false);
  assert.equal(isAway({ entity_id: "binary_sensor.presence", state: "off", attributes: {} }), true);
  assert.equal(isAway(undefined), false);
});

test("sibling finds the same-device entity, else the name pattern", () => {
  const hass = {
    entities: {
      "climate.lounge": { device_id: "d1" },
      "calendar.tado_home_18_zone_plan": { device_id: "d1" },
      "calendar.tado_home_19_zone_plan": { device_id: "d2" },
    },
    states: { "sensor.lounge_zone_mode": {} },
  };
  assert.equal(sibling(hass, "climate.lounge", "calendar", "_zone_plan"), "calendar.tado_home_18_zone_plan");
  assert.equal(sibling(hass, "climate.lounge", "sensor", "_zone_mode"), "sensor.lounge_zone_mode");
  assert.equal(sibling(hass, "climate.lounge", "button", "_resume_schedule"), undefined);
});
