/**
 * CC 1.1 — mobile/src/domain/__tests__/personalRecords.test.ts
 *
 * JOB:    Tests for PR detection.
 * READS:  —
 * WRITES: —
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */
// shortcut: uses Node's built-in test runner until Jest is set up with Expo; move these into Jest then.
import { test } from "node:test";
import assert from "node:assert/strict";
import { estimated1RM, personalRecords } from "../personalRecords.ts";
import type { SessionSets } from "../types.ts";

const lift = (exercise: string, weight: number, reps: number) => ({ kind: "lifting" as const, exercise, weight, reps });
const run = (distanceKm: number, durationSec: number) => ({ kind: "cardio" as const, exercise: "Run", distanceKm, durationSec });

test("estimated1RM (Epley)", () => {
  assert.equal(estimated1RM(100, 1), 100);
  assert.equal(estimated1RM(100, 10), 100 * (1 + 10 / 30));
});

test("heaviest: most weight, more reps breaks a tie, earlier date keeps an exact tie", () => {
  const sessions: SessionSets[] = [
    { date: "2026-01-10", sets: [lift("Bench", 100, 5)] }, // given out of order on purpose
    { date: "2026-01-05", sets: [lift("Bench", 100, 3), lift("Bench", 90, 12)] },
    { date: "2026-01-12", sets: [lift("Bench", 100, 5)] }, // exact tie: Jan 10 keeps it
  ];
  const bench = personalRecords(sessions).Bench;
  assert.deepEqual(bench.heaviest, { weight: 100, reps: 5, date: "2026-01-10" });
  // 90x12 → 126 beats 100x5 → 116.7
  assert.equal(bench.best1RM?.date, "2026-01-05");
  assert.equal(bench.best1RM?.reps, 12);
});

test("cardio: longest and fastest can be different runs", () => {
  const prs = personalRecords([
    { date: "2026-01-05", sets: [run(10, 3300)] }, // 330 s/km
    { date: "2026-01-06", sets: [run(5, 1400)] }, // 280 s/km
  ]);
  assert.equal(prs.Run.longest?.distanceKm, 10);
  assert.equal(prs.Run.fastest?.secPerKm, 280);
});

test("bad sets are not records: 0 reps, 0 distance, 0 time", () => {
  const prs = personalRecords([{ date: "2026-01-05", sets: [lift("Squat", 300, 0), run(0, 600), run(5, 0)] }]);
  assert.deepEqual(prs, {});
  assert.deepEqual(personalRecords([]), {});
});
