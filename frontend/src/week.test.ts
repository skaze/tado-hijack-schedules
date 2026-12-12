import assert from "node:assert/strict";
import { test } from "node:test";

import {
  changedDays,
  expandToGroups,
  mergeNext,
  moveBoundary,
  normaliseDay,
  heightFor,
  setTemp,
  tempFromHeight,
  splitBlock,
  stepTemp,
  type Block,
  type Week,
  DAYS,
} from "./week.ts";

const day: Block[] = [
  [0, 420, 16],
  [420, 1110, 18],
  [1110, 1200, 19],
  [1200, 1440, 16],
];

test("normalise fills gaps and merges", () => {
  assert.deepEqual(normaliseDay([[420, 480, 19], [480, 600, 19]]), [
    [0, 420, null],
    [420, 600, 19],
    [600, 1440, null],
  ]);
});

test("moveBoundary snaps and clamps", () => {
  const moved = moveBoundary(day, 1, 1087);
  assert.deepEqual(moved[1], [420, 1080, 18]);
  assert.deepEqual(moved[2], [1080, 1200, 19]);
  const clamped = moveBoundary(day, 1, 1300);
  assert.equal(clamped[1][1], 1185);
});

test("split and merge", () => {
  const split = splitBlock(day, 0);
  assert.deepEqual(split.slice(0, 2), [
    [0, 210, 16],
    [210, 420, 16],
  ]);
  assert.deepEqual(mergeNext(split, 0)[0], [0, 420, 16]);
});

test("changedDays", () => {
  const week = Object.fromEntries(DAYS.map((d) => [d, day])) as Week;
  const other = { ...week, sunday: [[0, 1440, null]] as Block[] };
  assert.deepEqual(changedDays(week, other), ["sunday"]);
});

test("temperature steps are half a degree on the half-degree grid", () => {
  assert.equal(stepTemp(14, 1), 14.5);
  assert.equal(stepTemp(14, -1), 13.5);
  assert.equal(stepTemp(14.1, 1), 14.5); // off-grid values snap
  assert.equal(stepTemp(14.3, -1), 14);
  let v = 15;
  for (let i = 0; i < 10; i++) v = stepTemp(v, -1);
  assert.equal(v, 10); // no float drift
  assert.equal(setTemp([[0, 1440, 15]], 0, 14.000000000000004)[0][2], 14);
});

test("dragging a block's top edge maps height to half degrees and back", () => {
  for (const t of [12, 13, 15.5, 18, 21, 22]) {
    assert.equal(tempFromHeight(heightFor(t, 12, 22), 12, 22), t);
  }
  assert.equal(tempFromHeight(60, 12, 22), 17); // 22 + 5/10*78 = 61 → 16.9 → 17
  assert.equal(tempFromHeight(100, 12, 22), 22);
  assert.equal(tempFromHeight(130, 12, 22), 22); // dragged above the card
  assert.equal(tempFromHeight(19, 12, 22), 12); // just above the off zone
  assert.equal(tempFromHeight(10, 12, 22), null); // dragged right down: off
});

test("expandToGroups widens days to whole sets of the layout", () => {
  assert.deepEqual(expandToGroups("one_day", ["saturday"]), [
    "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
  ]);
  assert.deepEqual(expandToGroups("three_day", ["tuesday", "sunday"]), [
    "monday", "tuesday", "wednesday", "thursday", "friday", "sunday",
  ]);
  assert.deepEqual(expandToGroups("three_day", ["saturday"]), ["saturday"]);
  assert.deepEqual(expandToGroups("seven_day", ["sunday", "monday"]), ["monday", "sunday"]);
  assert.deepEqual(expandToGroups("seven_day", []), []);
});
