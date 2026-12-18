/**
 * CC 1.1 — mobile/src/domain/__tests__/volume.test.ts
 *
 * JOB:    Tests for volume.ts. Run: node --test mobile/src/domain/__tests__/volume.test.ts
 * READS:  —
 * WRITES: —
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */
// shortcut: uses Node's built-in test runner until Jest is set up with Expo; move these into Jest then.
import { test } from "node:test";
import assert from "node:assert/strict";
import type { SetEntry } from "../types.ts";
import { cardioTotals, pace, setVolume, totalVolume, volumeByExercise } from "../volume.ts";

const workout: SetEntry[] = [
  { kind: "lifting", exercise: "Bench Press", reps: 10, weight: 100 },
  { kind: "lifting", exercise: "Bench Press", reps: 8, weight: 120 },
  { kind: "cardio", exercise: "Run", distanceKm: 5, durationSec: 1500 },
  { kind: "lifting", exercise: "Squat", reps: 5, weight: 200 },
  { kind: "cardio", exercise: "Row", distanceKm: 2, durationSec: 480 },
];

test("1. setVolume", () => {
  assert.equal(setVolume({ kind: "lifting", exercise: "Curl", reps: 10, weight: 100 }), 1000);
  assert.equal(setVolume({ kind: "lifting", exercise: "Pull-up", reps: 12, weight: 0 }), 0);
});

test("2. totalVolume skips cardio", () => {
  assert.equal(totalVolume(workout), 1000 + 960 + 1000);
  assert.equal(totalVolume([]), 0);
});

test("3. volumeByExercise", () => {
  assert.deepEqual(volumeByExercise(workout), { "Bench Press": 1960, Squat: 1000 });
  assert.deepEqual(volumeByExercise([]), {});
});

test("4. cardioTotals skips lifting", () => {
  assert.deepEqual(cardioTotals(workout), { distanceKm: 7, durationSec: 1980 });
  assert.deepEqual(cardioTotals([]), { distanceKm: 0, durationSec: 0 });
});

test("5. pace", () => {
  assert.equal(pace({ kind: "cardio", exercise: "Run", distanceKm: 5, durationSec: 1500 }), 300);
  assert.equal(pace({ kind: "cardio", exercise: "Bike", distanceKm: 0, durationSec: 600 }), null);
});
