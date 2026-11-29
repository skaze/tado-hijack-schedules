import assert from "node:assert/strict";
import { test } from "node:test";

import {
  changedDays,
  mergeNext,
  moveBoundary,
  normaliseDay,
  setTemp,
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
