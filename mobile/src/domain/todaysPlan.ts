/**
 * CC 1.1 — mobile/src/domain/todaysPlan.ts
 *
 * JOB:    TODAY'S PLAN. Pure function: (PlanRules, templates, date) → today's workout + today's macro targets.
 * READS:  arguments only
 * WRITES: — (pure)
 * NOTES:  OPEN DECISIONS 1 & 2 decided: follows the calendar. Most important file to unit-test.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import { daysBetween, weekday } from "./dates.ts";
import type { DayKey, PlanRules, TodaysPlan, WorkoutTemplate } from "./types.ts";

/**
 * OPEN DECISION 1 (decided): the split follows the calendar. A skipped day is just
 * skipped; tomorrow is tomorrow's split day. So OPEN DECISION 2 follows too: doing a
 * different workout does not move the cycle, and that day keeps its planned macros.
 */
export function todaysPlan(rules: PlanRules, templates: WorkoutTemplate[], date: DayKey): TodaysPlan {
  const { days } = rules;
  if (days.length === 0) return { splitDay: null, workout: null, macros: rules.staticMacros };
  if (rules.splitType === "weekly" && days.length !== 7) {
    throw new Error(`A weekly split needs 7 days, got ${days.length}`);
  }

  const index =
    rules.splitType === "weekly"
      ? weekday(date)
      : mod(daysBetween(rules.cycleStart, date), days.length);
  const splitDay = days[index];

  const workout = templates.find((t) => t.id === splitDay.templateId) ?? null;
  const macros = rules.macroMode === "perDay" ? (splitDay.macros ?? rules.staticMacros) : rules.staticMacros;
  return { splitDay, workout, macros };
}

/** % that stays positive, so days before cycleStart still land in the cycle. */
const mod = (a: number, n: number) => ((a % n) + n) % n;
