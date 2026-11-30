import assert from "node:assert/strict";
import { test } from "node:test";

import { heatingSpans, lastDateFor, numberState, toPoints, zonedMidnight } from "./history.ts";

test("zonedMidnight handles GMT, BST and the change days", () => {
  const london = "Europe/London";
  assert.equal(zonedMidnight({ y: 2026, m: 11, d: 29 }, london), Date.UTC(2026, 10, 29) / 1000);
  assert.equal(zonedMidnight({ y: 2026, m: 7, d: 1 }, london), Date.UTC(2026, 5, 30, 23) / 1000);
  // Clocks go forward at 01:00 on 29 March 2026: midnight is still GMT.
  assert.equal(zonedMidnight({ y: 2026, m: 3, d: 29 }, london), Date.UTC(2026, 2, 29) / 1000);
  // Clocks go back at 02:00 BST on 25 October 2026: midnight is still BST.
  assert.equal(zonedMidnight({ y: 2026, m: 10, d: 25 }, london), Date.UTC(2026, 9, 24, 23) / 1000);
  assert.equal(zonedMidnight({ y: 2026, m: 11, d: 29 }, "America/New_York"), Date.UTC(2026, 10, 29, 5) / 1000);
});

test("lastDateFor picks today or the most recent matching weekday", () => {
  const sunNoon = Date.UTC(2026, 10, 29, 12); // Sunday 29 Nov 2026
  assert.deepEqual(lastDateFor("sunday", "Europe/London", sunNoon), { y: 2026, m: 11, d: 29 });
  assert.deepEqual(lastDateFor("monday", "Europe/London", sunNoon), { y: 2026, m: 11, d: 23 });
  assert.deepEqual(lastDateFor("saturday", "Europe/London", sunNoon), { y: 2026, m: 11, d: 28 });
  // 23:30 UTC Sunday is already Monday in Auckland.
  assert.deepEqual(lastDateFor("monday", "Pacific/Auckland", Date.UTC(2026, 10, 29, 23, 30)), { y: 2026, m: 11, d: 30 });
});

test("toPoints and heatingSpans", () => {
  const start = 1_000_000;
  const rows = [
    { s: "0.0", lu: start - 600 }, // before midnight: clamped to 0
    { s: "40", lu: start + 6 * 3600 },
    { s: "unavailable", lu: start + 6.5 * 3600 }, // skipped
    { s: "0.0", lu: start + 7 * 3600 },
    { s: "55", lu: start + 30 * 3600 }, // after the end: ignored
  ];
  const pts = toPoints(rows, start, 600, numberState);
  assert.deepEqual(pts, [[0, 0], [360, 40], [420, 0], [600, 0]]);
  assert.deepEqual(heatingSpans(pts), [[360, 420, 40]]);
  assert.deepEqual(toPoints([], start, 600, numberState), []);
});

test("schedule mismatch: matches, early start, overrides and old schedules", async () => {
  const { scheduleMismatchMinutes, toSetpoints } = await import("./history.ts");
  const day: [number, number, number | null][] = [[0, 360, null], [360, 480, 18], [480, 870, null], [870, 1140, 18], [1140, 1440, null]];
  // Ran exactly to the schedule (off shown as "off" state, then 18, ...).
  const same: [number, number | null][] = [[0, null], [360, 18], [480, null], [870, 18], [1140, null], [1440, null]];
  assert.equal(scheduleMismatchMinutes(same, day), 0);
  // Early Start: setpoint 18 from 05:20, ahead of the 06:00 block.
  const early: [number, number | null][] = [[0, null], [320, 18], [480, null], [870, 18], [1140, null], [1440, null]];
  assert.equal(scheduleMismatchMinutes(early, day), 0);
  // A boost to 21 for an hour in the evening block.
  const boost: [number, number | null][] = [[0, null], [360, 18], [480, null], [870, 18], [960, 21], [1020, 18], [1140, null], [1440, null]];
  assert.equal(scheduleMismatchMinutes(boost, day), 60);
  // An older schedule: 19 instead of 18 all evening.
  const old: [number, number | null][] = [[0, null], [360, 18], [480, null], [870, 19], [1140, null], [1440, null]];
  assert.equal(scheduleMismatchMinutes(old, day), 270);
  // Frost protection setpoint during off blocks is fine.
  const frost: [number, number | null][] = [[0, 5], [360, 18], [480, 5], [870, 18], [1140, 5], [1440, 5]];
  assert.equal(scheduleMismatchMinutes(frost, day), 0);
  // Rows: off state, unknown rows skipped, attribute setpoints read.
  const start = 1_000_000;
  const pts = toSetpoints([
    { s: "off", lu: start },
    { s: "unavailable", lu: start + 100 * 60 },
    { s: "auto", a: { temperature: 18 }, lu: start + 360 * 60 },
  ], start, 600);
  assert.deepEqual(pts, [[0, null], [360, 18], [600, 18]]);
});
