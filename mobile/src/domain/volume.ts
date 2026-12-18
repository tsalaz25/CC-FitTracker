/**
 * CC 1.1 — mobile/src/domain/volume.ts
 *
 * JOB:    Volume from sets (reps × weight); cardio totals (distance, time).
 * READS:  arguments only
 * WRITES: — (pure)
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import type { CardioSet, LiftingSet, SetEntry } from "./types.ts";

/*
 * YOUR FIRST FILE. Fill in each function where it says `throw new Error("TODO")`.
 * Run the tests from the repo root:   node --test mobile/src/domain/__tests__/volume.test.ts
 * They all fail now. Make them pass one at a time, top to bottom.
 */

/** 1. Volume of one lifting set: reps × weight. 10 reps of 100 → 1000. */
export function setVolume(set: LiftingSet): number {
  return set.reps * set.weight;
}

/**
 * 2. Total volume of a workout. Only lifting sets count; skip cardio sets.
 * Hint: loop over `sets`, check `set.kind === "lifting"`, and inside that `if`
 * TypeScript knows `set` is a LiftingSet, so you can call setVolume(set).
 */
export function totalVolume(sets: SetEntry[]): number {
  let total = 0;
  for (let i = 0; i < sets.length; i++){
    const set = sets[i];
    if (set.kind === "lifting") {
      total += setVolume(set);
    }
  }
  return total;
}

/**
 * 3. Volume per exercise, e.g. { "Bench Press": 2400, "Squat": 3000 }.
 * Cardio sets are skipped. Hint: start with `const totals: Record<string, number> = {};`
 * and add to `totals[set.exercise]` (it is `undefined` the first time you see an exercise).
 */
export function volumeByExercise(sets: SetEntry[]): Record<string, number> {
  throw new Error("TODO");
}

/** 4. Add up all cardio sets. Lifting sets are skipped. No cardio → both 0. */
export function cardioTotals(sets: SetEntry[]): { distanceKm: number; durationSec: number } {
  throw new Error("TODO");
}

/**
 * 5. Pace in seconds per km. 5 km in 1500 s → 300 (a 5:00/km pace).
 * Edge case: distance 0 means pace can't be calculated, so return null instead of dividing by zero.
 */
export function pace(set: CardioSet): number | null {
  throw new Error("TODO");
}
