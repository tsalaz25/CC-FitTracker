/**
 * CC 1.1 — mobile/src/domain/personalRecords.ts
 *
 * JOB:    PRs per exercise (heaviest weight, best estimated 1RM, longest/fastest cardio).
 * READS:  arguments only (sessions + sets)
 * WRITES: — (pure)
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import type { DayKey, SessionSets } from "./types.ts";

export type LiftPR = { weight: number; reps: number; date: DayKey };
export type CardioPR = { distanceKm: number; secPerKm: number; date: DayKey };

export type ExercisePRs = {
  heaviest?: LiftPR; // most weight; more reps breaks a tie
  best1RM?: LiftPR & { estimated1RM: number };
  longest?: CardioPR; // most distance
  fastest?: CardioPR; // lowest seconds per km
};

/** Epley formula. A single rep is the real 1RM, not an estimate. */
export const estimated1RM = (weight: number, reps: number) => (reps === 1 ? weight : weight * (1 + reps / 30));

/** Best sets ever, per exercise. On a tie the earlier date keeps the PR. */
export function personalRecords(sessions: SessionSets[]): Record<string, ExercisePRs> {
  const prs: Record<string, ExercisePRs> = {};
  const sorted = [...sessions].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));

  for (const { date, sets } of sorted) {
    for (const set of sets) {
      // A failed set, or cardio missing distance or time, can't be a record.
      if (set.kind === "lifting" ? set.reps <= 0 : set.distanceKm <= 0 || set.durationSec <= 0) continue;
      const pr = (prs[set.exercise] ??= {});
      if (set.kind === "lifting") {
        const { weight, reps } = set;
        const h = pr.heaviest;
        if (!h || weight > h.weight || (weight === h.weight && reps > h.reps)) pr.heaviest = { weight, reps, date };
        const e = estimated1RM(weight, reps);
        if (!pr.best1RM || e > pr.best1RM.estimated1RM) pr.best1RM = { weight, reps, date, estimated1RM: e };
      } else {
        // shortcut: same math as pace() in volume.ts; call pace() once that TODO is done.
        const run = { distanceKm: set.distanceKm, secPerKm: set.durationSec / set.distanceKm, date };
        if (!pr.longest || run.distanceKm > pr.longest.distanceKm) pr.longest = run;
        if (!pr.fastest || run.secPerKm < pr.fastest.secPerKm) pr.fastest = run;
      }
    }
  }
  return prs;
}
