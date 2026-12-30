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

/** The thermostat's setpoint from a climate history row; null when heating is off. */
export function setpointAttr(row: HistoryRow): number | null | undefined {
  if (row.s === "off") return null;
  const v = row.a?.temperature;
  if (typeof v === "number") return v;
  if (v === null) return null;
  return undefined; // unknown (unavailable, no attributes): skip the row
}

/** Rows to [minute, setpoint|null] points on a day, carried on to `endMinute`. */
export function toSetpoints(rows: HistoryRow[], dayStart: number, endMinute: number): [number, number | null][] {
  const out: [number, number | null][] = [];
  for (const row of rows) {
    const t = row.lu ?? row.lc;
    const v = setpointAttr(row);
    if (t === undefined || v === undefined) continue;
    const minute = Math.max(0, (t - dayStart) / 60);
    if (minute > endMinute) break;
    out.push([minute, v]);
  }
  if (out.length) out.push([endMinute, out[out.length - 1][1]]);
  return out;
}

/**
 * Minutes on which the thermostat's setpoint disagreed with a day's schedule
 * (blocks as [start, end, temp|null]). A setpoint equal to the next block's
 * temperature counts as agreeing: that's Early Start warming up. Off blocks
 * agree with "off" or a frost-protection setpoint of 5 °C or less.
 */
export function scheduleMismatchMinutes(
  setpoints: [number, number | null][],
  day: [number, number, number | null][],
): number {
  const agrees = (sp: number | null, t: number | null) =>
    t === null ? sp === null || sp <= 5 : sp !== null && Math.abs(sp - t) < 0.25;
  let total = 0;
  for (let i = 0; i < setpoints.length - 1; i++) {
    const [from, sp] = setpoints[i];
    const to = setpoints[i + 1][0];
    // Walk the schedule blocks this stretch overlaps.
    day.forEach(([s, e, t], k) => {
      const a = Math.max(from, s);
      const b = Math.min(to, e);
      if (b <= a || agrees(sp, t)) return;
      const next = day[k + 1];
      if (next && agrees(sp, next[2])) return; // warming up early for the next block
      total += b - a;
    });
  }
  return total;
}

export type Setpoint = [number, number | null];
type DayBlocks = [number, number, number | null][];

/** Minutes per recorded step, matching the editor's snap. */
const STEP = 15;
const EARLY_LEAD = 180;

function valueAt<T>(steps: [number, T][], minute: number): T | undefined {
  let found: T | undefined;
  for (const [at, value] of steps) {
    if (at > minute) break;
    found = value;
  }
  return found;
}

function blockAt(day: DayBlocks, minute: number): number {
  return day.findIndex(([s, e]) => s <= minute && minute < e);
}

/**
 * Turn what a room was set to on a day into schedule blocks, in 15-minute steps
 * and half degrees.
 *
 * Time with nothing recorded (before the first reading, after `endMinute`) and
 * time when everyone was out (`home` 0) comes from `rest`. With `early`, a
 * setpoint raised ahead of a warmer block of `ran`, the schedule that was
 * running, is Tado's Early Start, so the block keeps its scheduled time.
 */
export function recordDay(
  setpoints: Setpoint[],
  endMinute: number,
  home: Point[],
  rest: DayBlocks,
  ran: DayBlocks | null,
  early: boolean,
): DayBlocks {
  const out: DayBlocks = [];
  for (let start = 0; start < DAY_MINUTES; start += STEP) {
    const mid = start + STEP / 2;
    const fallback = rest[blockAt(rest, mid)]?.[2] ?? null;
    let temp = mid <= endMinute && valueAt(home, mid) !== 0 ? valueAt(setpoints, mid) : undefined;
    if (temp === undefined) temp = fallback;
    else if (temp !== null) {
      temp = temp <= 5 ? null : Math.round(temp * 2) / 2;
      const i = early && ran ? blockAt(ran, mid) : -1;
      const next = i >= 0 ? ran![i + 1] : undefined;
      const now = i >= 0 ? ran![i][2] : null;
      if (next && next[2] === temp && (now === null || now < next[2]!) && next[0] - mid <= EARLY_LEAD) temp = now;
    }
    const last = out[out.length - 1];
    if (last && last[2] === temp) last[1] = start + STEP;
    else out.push([start, start + STEP, temp]);
  }
  return out;
}
