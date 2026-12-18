/**
 * CC 1.1 — mobile/src/domain/__tests__/todaysPlan.test.ts
 *
 * JOB:    Tests for todaysPlan: cycle splits, 7-day splits, skipped days, other workouts, carb cycling.
 * READS:  —
 * WRITES: —
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */
// shortcut: uses Node's built-in test runner until Jest is set up with Expo; move these into Jest then.
import { test } from "node:test";
import assert from "node:assert/strict";
import { todaysPlan } from "../todaysPlan.ts";
import type { Macros, PlanRules, WorkoutTemplate } from "../types.ts";

const base: Macros = { calories: 2500, protein: 180, carbs: 250, fat: 80 };
const high: Macros = { calories: 3000, protein: 180, carbs: 400, fat: 70 };
const templates: WorkoutTemplate[] = [
  { id: "push", name: "Push", type: "lifting" },
  { id: "pull", name: "Pull", type: "lifting" },
  { id: "legs", name: "Legs", type: "lifting" },
];
const ppl: PlanRules = {
  splitType: "cycle",
  days: [
    { label: "Push", templateId: "push" },
    { label: "Pull", templateId: "pull" },
    { label: "Legs", templateId: "legs", macros: high },
    { label: "Rest", templateId: null },
  ],
  cycleStart: "2026-01-05",
  macroMode: "static",
  staticMacros: base,
};
const name = (rules: PlanRules, date: string) => todaysPlan(rules, templates, date).splitDay?.label;

test("cycle: walks the split day by day and wraps", () => {
  assert.equal(name(ppl, "2026-01-05"), "Push");
  assert.equal(name(ppl, "2026-01-06"), "Pull");
  assert.equal(name(ppl, "2026-01-08"), "Rest");
  assert.equal(name(ppl, "2026-01-09"), "Push"); // wraps
  assert.equal(name(ppl, "2026-02-05"), "Rest"); // 31 days in: 31 % 4 = 3
  assert.equal(name(ppl, "2026-01-04"), "Rest"); // the day before cycleStart is the last slot
  assert.equal(name(ppl, "2026-01-01"), "Push"); // 4 days before: a full cycle back
});

test("decision 1: a skipped day doesn't shift the cycle (follows the calendar)", () => {
  // Push on Monday was skipped; Tuesday is still Pull. No session history is even passed in.
  assert.equal(name(ppl, "2026-01-06"), "Pull");
});

test("rest day and plan rows: workout + template lookup", () => {
  assert.deepEqual(todaysPlan(ppl, templates, "2026-01-05").workout, templates[0]);
  assert.equal(todaysPlan(ppl, templates, "2026-01-08").workout, null); // rest
  // Template deleted after the split was saved: keep the split day, no workout to start.
  const plan = todaysPlan(ppl, [], "2026-01-05");
  assert.equal(plan.splitDay?.label, "Push");
  assert.equal(plan.workout, null);
});

test("macros: static ignores per-day targets; perDay uses them with static as fallback", () => {
  assert.deepEqual(todaysPlan(ppl, templates, "2026-01-07").macros, base); // Legs, but static mode
  const cycling: PlanRules = { ...ppl, macroMode: "perDay" };
  assert.deepEqual(todaysPlan(cycling, templates, "2026-01-07").macros, high); // Legs = high carb
  assert.deepEqual(todaysPlan(cycling, templates, "2026-01-05").macros, base); // Push has none → static
});

test("weekly split: Monday is slot 0, regardless of cycleStart", () => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label) => ({ label, templateId: null }));
  const weekly: PlanRules = { ...ppl, splitType: "weekly", days, cycleStart: "2026-01-07" };
  assert.equal(name(weekly, "2026-01-05"), "Mon");
  assert.equal(name(weekly, "2026-01-11"), "Sun");
  assert.equal(name(weekly, "2026-12-17"), "Thu");
  assert.throws(() => todaysPlan({ ...weekly, days: days.slice(0, 6) }, templates, "2026-01-05"));
});

test("no split yet: static macros, nothing planned", () => {
  assert.deepEqual(todaysPlan({ ...ppl, days: [] }, templates, "2026-01-05"), {
    splitDay: null,
    workout: null,
    macros: base,
  });
});
