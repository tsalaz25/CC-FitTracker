/**
 * CC 1.1 — mobile/src/domain/types.ts
 *
 * JOB:    Shared domain types: WorkoutType, SetEntry (lifting | cardio; interval TBD), Macros, PlanRules, TodaysPlan, DailySummary, PRs.
 * READS:  —
 * WRITES: —
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

// OPEN DECISION 4: Hyrox / interval fields are not decided yet, so only lifting + cardio exist for now.
export type WorkoutType = "lifting" | "cardio" | "hyrox" | "interval";

export type LiftingSet = {
  kind: "lifting";
  exercise: string;
  reps: number;
  weight: number; // in the user's unit (lb or kg); volume doesn't care which
};

export type CardioSet = {
  kind: "cardio";
  exercise: string;
  distanceKm: number;
  durationSec: number;
};

/** One logged set. `kind` tells TypeScript which shape it is. */
export type SetEntry = LiftingSet | CardioSet;

/** A day, as "YYYY-MM-DD". Make one with dayKey() in dates.ts, never by hand from a Date. */
export type DayKey = string;

export type Macros = { calories: number; protein: number; carbs: number; fat: number };

/** Only the template fields the plan needs; MAKE WORKOUT adds exercises later. */
export type WorkoutTemplate = { id: string; name: string; type: WorkoutType };

/** One slot in the split. templateId null = rest day. macros = this day's targets in "perDay" mode. */
export type SplitDay = { label: string; templateId: string | null; macros?: Macros };

export type PlanRules = {
  /** "cycle": days repeat from cycleStart (Upper-Lower-Rest). "weekly": exactly 7 days, Monday first. */
  splitType: "cycle" | "weekly";
  days: SplitDay[];
  cycleStart: DayKey; // used by "cycle" only
  macroMode: "static" | "perDay";
  staticMacros: Macros; // every day in "static"; fallback for days without macros in "perDay"
};

export type TodaysPlan = {
  splitDay: SplitDay | null; // null = no split set up yet
  workout: WorkoutTemplate | null; // null = rest day, no split, or template was deleted
  macros: Macros;
};

/** One row per day, rebuilt by dailySummary.recompute(date). */
export type DailySummary = {
  date: DayKey;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  workoutDone: boolean;
  workoutName: string | null;
  volume: number;
  weight: number | null; // body weight logged that day
};

/** A finished workout, as personalRecords() needs it. */
export type SessionSets = { date: DayKey; sets: SetEntry[] };
