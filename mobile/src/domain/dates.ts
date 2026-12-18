/**
 * CC 1.1 — mobile/src/domain/dates.ts
 *
 * JOB:    What 'today' is: local-day keys, week ranges, 35-day window.
 * READS:  device clock / time zone
 * WRITES: —
 * NOTES:  OPEN DECISION 7 (food logged after midnight, time zones).
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import type { DayKey } from "./types.ts";

/** OPEN DECISION 7 (decided): before 4 a.m. still counts as the day before. */
export const DAY_CUTOFF_HOUR = 4;

const MS_PER_DAY = 86_400_000;
const pad = (n: number) => String(n).padStart(2, "0");

/** Which day a moment belongs to, on the phone's clock, with the 4 a.m. cutoff. */
export function dayKey(moment: Date = new Date()): DayKey {
  const d = new Date(moment);
  // setDate (not "minus 4 hours") so daylight-saving changes can't shift the day.
  if (d.getHours() < DAY_CUTOFF_HOUR) d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// Day math happens in UTC, where every day is exactly 24 h long.
function toUtcMs(key: DayKey): number {
  const [y, m, d] = key.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

export function addDays(key: DayKey, n: number): DayKey {
  return new Date(toUtcMs(key) + n * MS_PER_DAY).toISOString().slice(0, 10);
}

/** Whole days from `from` to `to`. Negative if `to` is earlier. */
export function daysBetween(from: DayKey, to: DayKey): number {
  return Math.round((toUtcMs(to) - toUtcMs(from)) / MS_PER_DAY);
}

/** 0 = Monday … 6 = Sunday. */
export function weekday(key: DayKey): number {
  return (new Date(toUtcMs(key)).getUTCDay() + 6) % 7;
}

/** Monday-to-Sunday week that contains `key`. */
export function weekRange(key: DayKey): { start: DayKey; end: DayKey } {
  const start = addDays(key, -weekday(key));
  return { start, end: addDays(start, 6) };
}

/** The n days ending on `key`, oldest first. lastNDays(today, 35) is the TRACK window. */
export function lastNDays(key: DayKey, n: number): DayKey[] {
  return Array.from({ length: n }, (_, i) => addDays(key, i - n + 1));
}
