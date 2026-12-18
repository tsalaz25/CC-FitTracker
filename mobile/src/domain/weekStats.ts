/**
 * CC 1.1 — mobile/src/domain/weekStats.ts
 *
 * JOB:    Workouts this week, average calories, 7-day average weight from Daily Summaries.
 * READS:  arguments only
 * WRITES: — (pure)
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import { lastNDays, weekRange } from "./dates.ts";
import type { DailySummary, DayKey } from "./types.ts";

export type WeekStats = {
  workoutsDone: number; // this Monday–Sunday week
  avgCalories: number | null; // this week, over days with food logged; null = none logged
  avgWeight: number | null; // last 7 days, over days with a weigh-in; null = none
};

export function weekStats(summaries: DailySummary[], today: DayKey): WeekStats {
  const { start } = weekRange(today);
  // DayKeys are "YYYY-MM-DD", so string order is date order.
  const thisWeek = summaries.filter((s) => s.date >= start && s.date <= today);
  const last7 = new Set(lastNDays(today, 7));

  return {
    workoutsDone: thisWeek.filter((s) => s.workoutDone).length,
    // Days with 0 calories are days nothing was logged; counting them would drag the average down.
    avgCalories: average(thisWeek.filter((s) => s.calories > 0).map((s) => s.calories)),
    avgWeight: average(summaries.filter((s) => last7.has(s.date) && s.weight !== null).map((s) => s.weight!)),
  };
}

function average(values: number[]): number | null {
  return values.length === 0 ? null : values.reduce((a, b) => a + b, 0) / values.length;
}
