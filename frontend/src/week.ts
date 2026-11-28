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
  out[i][2] = temp;
  return out;
}

export function fmt(minutes: number): string {
  if (minutes >= DAY_MINUTES) return "24:00";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Cool-to-warm fill colours, one per whole degree from 13 °C to 21 °C. */
const RAMP = [
  "#9ecae1", // <=13
  "#a6dbd4", // 14
  "#b8e0b0", // 15
  "#d9e8a0", // 16
  "#f3e08a", // 17
  "#f8c77e", // 18
  "#f5a36f", // 19
  "#ef8a6a", // 20
  "#e46c6c", // >=21
];

/** Temperature to a fill colour (off is a neutral grey that works in light and dark). */
export function tempColour(temp: number | null): string {
  if (temp === null) return "var(--ths-off, rgba(127,127,127,0.18))";
  const i = Math.min(RAMP.length - 1, Math.max(0, Math.floor(temp) - 13));
  return RAMP[i];
}
