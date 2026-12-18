/**
 * CC 1.1 — mobile/src/domain/__tests__/weekStats.test.ts
 *
 * JOB:    Tests for weekStats: week edges, empty days, missing weigh-ins.
 * READS:  —
 * WRITES: —
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */
// shortcut: uses Node's built-in test runner until Jest is set up with Expo; move these into Jest then.
import { test } from "node:test";
import assert from "node:assert/strict";
import { weekStats } from "../weekStats.ts";
import type { DailySummary } from "../types.ts";

const day = (date: string, o: Partial<DailySummary> = {}): DailySummary => ({
  date, calories: 0, protein: 0, carbs: 0, fat: 0, workoutDone: false, workoutName: null, volume: 0, weight: null, ...o,
});

test("counts only this Monday–Sunday week up to today", () => {
  const today = "2026-01-07"; // Wednesday
  const s = [
    day("2026-01-04", { workoutDone: true, calories: 9999 }), // last Sunday: not this week
    day("2026-01-05", { workoutDone: true, calories: 2000 }),
    day("2026-01-06", { calories: 0 }), // nothing logged: not in the average
    day("2026-01-07", { workoutDone: true, calories: 3000 }),
    day("2026-01-08", { workoutDone: true, calories: 9999 }), // future row: ignored
  ];
  const r = weekStats(s, today);
  assert.equal(r.workoutsDone, 2);
  assert.equal(r.avgCalories, 2500);
});

test("avg weight uses the last 7 days, skipping days with no weigh-in", () => {
  const s = [
    day("2026-01-07", { weight: 80 }), // 8 days before today: out
    day("2026-01-08", { weight: 82 }),
    day("2026-01-10"),
    day("2026-01-14", { weight: 84 }),
  ];
  assert.equal(weekStats(s, "2026-01-14").avgWeight, 83);
});

test("nothing logged: zero workouts, null averages", () => {
  assert.deepEqual(weekStats([], "2026-01-07"), { workoutsDone: 0, avgCalories: null, avgWeight: null });
});
