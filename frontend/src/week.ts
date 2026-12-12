// Pure week helpers shared by the card (mirrors model.py on the backend).

export const DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;
export type DayName = (typeof DAYS)[number];
export const DAY_SHORT: Record<DayName, string> = {
  monday: "Mon",
  tuesday: "Tue",
  wednesday: "Wed",
  thursday: "Thu",
  friday: "Fri",
  saturday: "Sat",
  sunday: "Sun",
};

/** [startMinute, endMinute, temperature or null for off] */
export type Block = [number, number, number | null];
export type Week = Record<DayName, Block[]>;

export const DAY_MINUTES = 1440;
export const SNAP = 15;

export function cloneWeek(week: Week): Week {
  const out = {} as Week;
  for (const d of DAYS) out[d] = week[d].map((b) => [b[0], b[1], b[2]] as Block);
  return out;
}

/** Sort, drop empty blocks, fill gaps with off and merge equal neighbours. */
export function normaliseDay(blocks: Block[]): Block[] {
  const sorted = blocks
    .filter((b) => b[1] > b[0])
    .map((b) => [b[0], b[1], b[2] === null ? null : Math.round(b[2] * 10) / 10] as Block)
    .sort((a, b) => a[0] - b[0]);
  const filled: Block[] = [];
  let cursor = 0;
  for (const [s, e, t] of sorted) {
    const start = Math.max(s, cursor);
    if (start > cursor) filled.push([cursor, start, null]);
    if (e > start) filled.push([start, e, t]);
    cursor = Math.max(cursor, e);
  }
  if (cursor < DAY_MINUTES) filled.push([cursor, DAY_MINUTES, null]);
  const merged: Block[] = [];
  for (const b of filled) {
    const last = merged[merged.length - 1];
    if (last && last[2] === b[2]) last[1] = b[1];
    else merged.push([b[0], b[1], b[2]]);
  }
  return merged;
}

export function daysEqual(a: Block[], b: Block[]): boolean {
  const x = normaliseDay(a);
  const y = normaliseDay(b);
  return x.length === y.length && x.every((blk, i) => blk.every((v, j) => v === y[i][j]));
}

export function changedDays(a: Week | null, b: Week | null): DayName[] {
  if (!a || !b) return [...DAYS];
  return DAYS.filter((d) => !daysEqual(a[d], b[d]));
}

// ----- editing layouts ---------------------------------------------------------
// Named after Tado's timetables, but only about how the card groups days while
// editing: Tado can keep running seven-day whatever the layout.

export type Layout = "one_day" | "three_day" | "seven_day";
export const LAYOUTS: Layout[] = ["one_day", "three_day", "seven_day"];
export const LAYOUT_LABEL: Record<Layout, string> = {
  one_day: "Mon–Sun",
  three_day: "Mon–Fri · Sat · Sun",
  seven_day: "Each day",
};

const WEEKDAYS: DayName[] = ["monday", "tuesday", "wednesday", "thursday", "friday"];

export function layoutGroups(layout: Layout): DayName[][] {
  if (layout === "one_day") return [[...DAYS]];
  if (layout === "three_day") return [[...WEEKDAYS], ["saturday"], ["sunday"]];
  return DAYS.map((d) => [d]);
}

/** The group of `layout` that contains `day`. */
export function groupOf(layout: Layout, day: DayName): DayName[] {
  return layoutGroups(layout).find((g) => g.includes(day)) ?? [day];
}

export function groupLabel(group: DayName[]): string {
  return group.length === 1
    ? DAY_SHORT[group[0]]
    : `${DAY_SHORT[group[0]]}–${DAY_SHORT[group[group.length - 1]]}`;
}

/** Every day in the groups of `layout` that hold any of `days`, in week order. */
export function expandToGroups(layout: Layout, days: DayName[]): DayName[] {
  const hit = new Set(days.flatMap((d) => groupOf(layout, d)));
  return DAYS.filter((d) => hit.has(d));
}

/** True when every group of the layout has identical days. */
export function layoutFits(week: Week, layout: Layout): boolean {
  return layoutGroups(layout).every((g) => g.every((d) => daysEqual(week[d], week[g[0]])));
}

/** Simplest layout the week fits exactly (mirrors best_timetable in model.py). */
export function bestLayout(week: Week): Layout {
  return LAYOUTS.find((l) => layoutFits(week, l)) ?? "seven_day";
}

/**
 * Make a week fit a layout: each group takes the blocks of `source` if it is in
 * the group, else of the group's first day. A week that already fits is unchanged.
 */
export function applyLayout(week: Week, layout: Layout, source: DayName): Week {
  const out = cloneWeek(week);
  for (const g of layoutGroups(layout)) {
    const from = g.includes(source) ? source : g[0];
    for (const d of g) out[d] = week[from].map((b) => [b[0], b[1], b[2]] as Block);
  }
  return out;
}

/** Copy one day's blocks onto several days. */
export function setDays(week: Week, days: DayName[], blocks: Block[]): Week {
  const out = cloneWeek(week);
  for (const d of days) out[d] = blocks.map((b) => [b[0], b[1], b[2]] as Block);
  return out;
}

export function weeksEqual(a: Week | null, b: Week | null): boolean {
  return changedDays(a, b).length === 0;
}

export function snap(minutes: number): number {
  return Math.round(minutes / SNAP) * SNAP;
}

/** Move the boundary between block i and i+1, keeping each at least one snap long. */
export function moveBoundary(day: Block[], i: number, minute: number): Block[] {
  if (i < 0 || i >= day.length - 1) return day;
  const lo = day[i][0] + SNAP;
  const hi = day[i + 1][1] - SNAP;
  const m = Math.min(hi, Math.max(lo, snap(minute)));
  const out = day.map((b) => [b[0], b[1], b[2]] as Block);
  out[i][1] = m;
  out[i + 1][0] = m;
  return out;
}

/** Split block i at its midpoint (snapped). Returns the day unchanged if too short. */
export function splitBlock(day: Block[], i: number): Block[] {
  const [s, e, t] = day[i];
  if (e - s < 2 * SNAP) return day;
  const mid = Math.min(e - SNAP, Math.max(s + SNAP, snap((s + e) / 2)));
  const out = day.map((b) => [b[0], b[1], b[2]] as Block);
  out.splice(i, 1, [s, mid, t], [mid, e, t]);
  return out;
}

/** Merge block i with the next block; the merged block keeps block i's temperature. */
export function mergeNext(day: Block[], i: number): Block[] {
  if (i < 0 || i >= day.length - 1) return day;
  const out = day.map((b) => [b[0], b[1], b[2]] as Block);
  out[i][1] = out[i + 1][1];
  out.splice(i + 1, 1);
  return out;
}

export function setTemp(day: Block[], i: number, temp: number | null): Block[] {
  const out = day.map((b) => [b[0], b[1], b[2]] as Block);
  // One decimal at most, so float noise (14.000000000000004) never shows or saves.
  out[i][2] = temp === null ? null : Math.round(temp * 10) / 10;
  return out;
}

/**
 * Block height in the room editor (percent of the editor) for a temperature,
 * on a scale from `min` to `max`. Off blocks are a low fixed stub.
 */
export function heightFor(t: number | null, min: number, max: number): number {
  if (t === null) return 14;
  return 22 + ((Math.min(max, Math.max(min, t)) - min) / (max - min)) * 78;
}

/**
 * The temperature a block's top edge dragged to `pct` (percent of the editor
 * height) stands for: the inverse of heightFor, snapped to half a degree.
 * Dragging below the lowest step turns the block off.
 */
export function tempFromHeight(pct: number, min: number, max: number): number | null {
  if (pct < 18) return null;
  const t = min + ((pct - 22) / 78) * (max - min);
  return Math.min(max, Math.max(min, Math.round(t * 2) / 2));
}

/** The −/+ step for temperatures in the card. */
export const TEMP_STEP = 0.5;

/** One −/+ press: move half a degree and land on the half-degree grid. */
export function stepTemp(value: number, direction: 1 | -1): number {
  return Math.round((value + direction * TEMP_STEP) * 2) / 2;
}

export function fmt(minutes: number): string {
  if (minutes >= DAY_MINUTES) return "24:00";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

// ----- Early Start ---------------------------------------------------------------
// Tado heats ahead of a block so the room is warm when it starts, but never says
// when it will begin. Estimate it from the room's heat-up rate (°C per hour),
// which the integration learns from what Tado is seen doing.

export const EARLY_MAX_LEAD = 180;
const EARLY_MIN_LEAD = 5;

export interface WarmUp {
  block: number; // minute the warmer block starts
  target: number;
  from: number; // minute heating is expected to (or did) start
  seen: boolean; // true when Tado was seen starting at `from`
}

/**
 * Estimated warm-ups for a day: each block warmer than the one before gets a
 * lead of (rise / rate) hours, rounded to 5 minutes and capped at 3 hours.
 * `offBase` is the room temperature assumed after an off block.
 */
export function estimateWarmUps(day: Block[], rate: number, offBase: number): WarmUp[] {
  const out: WarmUp[] = [];
  for (let i = 1; i < day.length; i++) {
    const [start, , target] = day[i];
    const prev = day[i - 1][2];
    if (target === null || (prev !== null && target <= prev)) continue;
    const rise = target - (prev ?? Math.min(offBase, target));
    if (rise <= 0 || rate <= 0) continue;
    const raw = (rise / rate) * 60;
    if (raw < EARLY_MIN_LEAD) continue; // judge before rounding up to 5 min
    const lead = Math.min(EARLY_MAX_LEAD, Math.round(raw / 5) * 5);
    out.push({ block: start, target, from: Math.max(0, start - lead), seen: false });
  }
  return out;
}

/** A block length for people: "45 min", "2 h", "10 h 45". */
export function fmtDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
}

/**
 * Fill colours on a "how it feels" scale (indoors, sitting still), one per whole degree from 13 °C to 24 °C:
 * cold <=14, chilly 15-16, cool 17, fresh 18, comfortable 19, comfortably warm 20, warm 21,
 * very warm 22, hot 23, excessive >=24.
 */
const RAMP = [
  "#9ecae1", // <=13 cold
  "#9ecae1", // 14 cold
  "#a6dbd4", // 15 chilly
  "#a6dbd4", // 16 chilly
  "#b8e0b0", // 17 cool
  "#d9e8a0", // 18 fresh
  "#f3e08a", // 19 comfortable
  "#f8c77e", // 20 comfortably warm
  "#f5a36f", // 21 warm
  "#ef8a6a", // 22 very warm
  "#e46c6c", // 23 hot
  "#a3182c", // >=24 excessive
];

/** Text versions of the fill colours (same steps, darker so they read on a card background). */
const TEXT_RAMP = [
  "#3182ce", // <=13 cold
  "#3182ce", // 14 cold
  "#1a9c9c", // 15 chilly
  "#1a9c9c", // 16 chilly
  "#2fa877", // 17 cool
  "#7cb342", // 18 fresh
  "#c9a400", // 19 comfortable
  "#e89a2c", // 20 comfortably warm
  "#e67a1e", // 21 warm
  "#e0603a", // 22 very warm
  "#d32f2f", // 23 hot
  "#a3182c", // >=24 excessive
];

/** Temperature to a text colour on the feeling scale, or null when there is no temperature. */
export function tempTextColour(temp: number | null): string | null {
  if (temp === null || !Number.isFinite(temp)) return null;
  return TEXT_RAMP[Math.min(TEXT_RAMP.length - 1, Math.max(0, Math.floor(temp) - 13))];
}

/** Label colour on a fill: white on the dark excessive band, otherwise the card default. */
export function tempInk(temp: number | null): string {
  return temp !== null && Math.floor(temp) >= 24 ? "#fff" : "#222";
}

/** Temperature to a fill colour (off is a neutral grey that works in light and dark). */
export function tempColour(temp: number | null): string {
  if (temp === null) return "var(--ths-off, rgba(127,127,127,0.18))";
  const i = Math.min(RAMP.length - 1, Math.max(0, Math.floor(temp) - 13));
  return RAMP[i];
}
