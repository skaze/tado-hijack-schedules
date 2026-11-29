import assert from "node:assert/strict";
import { test } from "node:test";

import {
  DAYS,
  applyLayout,
  bestLayout,
  estimateWarmUps,
  fmtDuration,
  groupLabel,
  groupOf,
  layoutFits,
  layoutGroups,
  setDays,
  type Block,
  type Week,
} from "./week.ts";

const work: Block[] = [
  [0, 420, 16],
  [420, 465, 18],
  [465, 1110, 15],
  [1110, 1440, 16],
];
const home: Block[] = [
  [0, 420, 16],
  [420, 1440, 18],
];

function weekOf(weekday: Block[], weekend: Block[]): Week {
  const w = {} as Week;
  for (const d of DAYS) w[d] = (d === "saturday" || d === "sunday" ? weekend : weekday).map((b) => [...b] as Block);
  return w;
}

test("groups and labels", () => {
  assert.deepEqual(layoutGroups("one_day"), [[...DAYS]]);
  assert.equal(layoutGroups("three_day").length, 3);
  assert.equal(layoutGroups("seven_day").length, 7);
  assert.deepEqual(groupOf("three_day", "wednesday"), ["monday", "tuesday", "wednesday", "thursday", "friday"]);
  assert.deepEqual(groupOf("three_day", "sunday"), ["sunday"]);
  assert.equal(groupLabel(groupOf("three_day", "tuesday")), "Mon–Fri");
  assert.equal(groupLabel(groupOf("one_day", "sunday")), "Mon–Sun");
  assert.equal(groupLabel(["saturday"]), "Sat");
});

test("best layout picks the simplest that fits", () => {
  assert.equal(bestLayout(weekOf(home, home)), "one_day");
  assert.equal(bestLayout(weekOf(work, home)), "three_day");
  const odd = weekOf(work, home);
  odd.wednesday = home.map((b) => [...b] as Block);
  assert.equal(bestLayout(odd), "seven_day");
  assert.ok(layoutFits(odd, "seven_day"));
  assert.ok(!layoutFits(odd, "three_day"));
});

test("going coarser follows the selected day; a fitting week is unchanged", () => {
  const odd = weekOf(work, home);
  odd.wednesday = [[0, 1440, 20]];
  const fromWed = applyLayout(odd, "three_day", "wednesday");
  for (const d of ["monday", "friday"] as const) assert.deepEqual(fromWed[d], [[0, 1440, 20]]);
  assert.deepEqual(fromWed.saturday, home); // weekend groups untouched
  const fromSat = applyLayout(odd, "three_day", "saturday");
  assert.deepEqual(fromSat.wednesday, work); // weekday group follows Monday
  const fits = weekOf(work, home);
  assert.deepEqual(applyLayout(fits, "three_day", "sunday"), fits);
  assert.deepEqual(applyLayout(fits, "one_day", "sunday").monday, home);
});

test("setDays copies blocks without sharing arrays", () => {
  const w = weekOf(work, home);
  const out = setDays(w, ["saturday", "sunday"], work);
  assert.deepEqual(out.sunday, work);
  out.sunday[0][2] = 99;
  assert.equal(work[0][2], 16);
  assert.deepEqual(w.sunday, home); // input not mutated
});

test("fmtDuration", () => {
  assert.equal(fmtDuration(45), "45 min");
  assert.equal(fmtDuration(120), "2 h");
  assert.equal(fmtDuration(645), "10 h 45");
  assert.equal(fmtDuration(1440), "24 h");
});

test("estimateWarmUps", () => {
  // 1.5 °C/h: 16 -> 18 is 80 min; 15 -> 16 at 18:30 is 40 min.
  assert.deepEqual(estimateWarmUps(work, 1.5, 14), [
    { block: 420, target: 18, from: 340, seen: false },
    { block: 1110, target: 16, from: 1070, seen: false },
  ]);
  // Steps down and tiny rises get nothing; leads cap at 3 h.
  assert.deepEqual(estimateWarmUps([[0, 600, 20], [600, 1440, 16]], 1.5, 14), []);
  assert.deepEqual(estimateWarmUps([[0, 600, 18], [600, 1440, 18.1]], 1.5, 14), []);
  assert.equal(estimateWarmUps([[0, 600, null], [600, 1440, 21]], 1, 10)[0].from, 420);
  // After an off block the room is assumed to be at offBase.
  assert.equal(estimateWarmUps([[0, 600, null], [600, 1440, 18]], 2, 16)[0].from, 540);
});
