// What actually happened in a room, from Home Assistant's history, for the
// "Actual" overlay: the room temperature and when the radiator was calling.

import { DAYS, DAY_MINUTES, type DayName } from "./week.ts";

/** One compressed history row: state, attributes, last updated (epoch s). */
export interface HistoryRow {
  s: string;
  a?: Record<string, unknown>;
  lu?: number;
  lc?: number;
}

export interface YMD {
  y: number;
  m: number; // 1-12
  d: number;
}

/** Point in a day: [minute since midnight, value]. */
export type Point = [number, number];

function partsIn(epochMs: number, timeZone: string): Record<string, number> {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(epochMs));
  const out: Record<string, number> = {};
  for (const p of parts) if (p.type !== "literal") out[p.type] = Number(p.value);
  return out;
}

/** Epoch seconds of local midnight on a date in `timeZone` (DST-safe). */
export function zonedMidnight(date: YMD, timeZone: string): number {
  const guess = Date.UTC(date.y, date.m - 1, date.d);
  // Offset of the zone at that instant, then correct once more for DST edges.
  let t = guess;
  for (let i = 0; i < 2; i++) {
    const p = partsIn(t, timeZone);
    const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    t = guess - (asUtc - t);
  }
  return t / 1000;
}

/** The latest date, today included, that falls on `day` in `timeZone`. */
export function lastDateFor(day: DayName, timeZone: string, nowMs = Date.now()): YMD {
  const today = partsIn(nowMs, timeZone);
  const base = new Date(Date.UTC(today.year, today.month - 1, today.day));
  const todayIdx = (base.getUTCDay() + 6) % 7; // Monday = 0
  const back = (todayIdx - DAYS.indexOf(day) + 7) % 7;
  base.setUTCDate(base.getUTCDate() - back);
  return { y: base.getUTCFullYear(), m: base.getUTCMonth() + 1, d: base.getUTCDate() };
}

/**
 * Rows to points on a day starting at `dayStart` (epoch s), up to `endMinute`.
 * `value` picks the number from a row (null skips it).
 */
export function toPoints(
  rows: HistoryRow[],
  dayStart: number,
  endMinute: number,
  value: (row: HistoryRow) => number | null,
): Point[] {
  const out: Point[] = [];
  for (const row of rows) {
    const t = row.lu ?? row.lc;
    const v = value(row);
    if (t === undefined || v === null || !Number.isFinite(v)) continue;
    const minute = Math.max(0, (t - dayStart) / 60);
    if (minute > endMinute) break;
    out.push([minute, v]);
  }
  // Carry the last reading on to the end, so the line reaches "now".
  if (out.length) out.push([endMinute, out[out.length - 1][1]]);
  return out;
}

/** Spans [start, end, power] where the radiator was calling (power > 0). */
export function heatingSpans(points: Point[]): [number, number, number][] {
  const spans: [number, number, number][] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [start, power] = points[i];
    const end = points[i + 1][0];
    if (power > 0 && end > start) spans.push([start, end, power]);
  }
  return spans;
}

export function numberState(row: HistoryRow): number | null {
  const v = Number(row.s);
  return row.s === "" || !Number.isFinite(v) ? null : v;
}

export function currentTempAttr(row: HistoryRow): number | null {
  const v = row.a?.current_temperature;
  return typeof v === "number" ? v : null;
}

export const DAY_END = DAY_MINUTES;
