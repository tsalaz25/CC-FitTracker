/**
 * CC 1.1 — mobile/src/domain/__tests__/dates.test.ts
 *
 * JOB:    Tests for dates: 4 a.m. cutoff, day math across months/years/DST, weeks.
 * READS:  —
 * WRITES: —
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */
// shortcut: uses Node's built-in test runner until Jest is set up with Expo; move these into Jest then.
import { test } from "node:test";
import assert from "node:assert/strict";
import { addDays, dayKey, daysBetween, lastNDays, weekday, weekRange } from "../dates.ts";

test("dayKey: before 4 a.m. counts as the day before", () => {
  assert.equal(dayKey(new Date(2026, 0, 6, 3, 59)), "2026-01-05");
  assert.equal(dayKey(new Date(2026, 0, 6, 4, 0)), "2026-01-06");
  assert.equal(dayKey(new Date(2026, 0, 6, 23, 59)), "2026-01-06");
  assert.equal(dayKey(new Date(2026, 0, 1, 1, 0)), "2025-12-31"); // crosses the year
  assert.equal(dayKey(new Date(2026, 2, 1, 2, 0)), "2026-02-28"); // crosses the month
});

test("dayKey: DST change days", () => {
  // US DST starts 2026-03-08 and ends 2026-11-01; in other zones these are plain days.
  assert.equal(dayKey(new Date(2026, 2, 8, 3, 30)), "2026-03-07");
  assert.equal(dayKey(new Date(2026, 2, 8, 12, 0)), "2026-03-08");
  assert.equal(dayKey(new Date(2026, 10, 1, 1, 30)), "2026-10-31");
});

test("addDays / daysBetween", () => {
  assert.equal(addDays("2026-02-28", 1), "2026-03-01");
  assert.equal(addDays("2028-02-28", 1), "2028-02-29"); // leap year
  assert.equal(addDays("2026-01-01", -1), "2025-12-31");
  assert.equal(addDays("2026-03-07", 2), "2026-03-09"); // over US DST start
  assert.equal(daysBetween("2026-01-01", "2026-01-01"), 0);
  assert.equal(daysBetween("2026-01-01", "2027-01-01"), 365);
  assert.equal(daysBetween("2026-01-10", "2026-01-01"), -9);
  assert.equal(daysBetween("2026-03-01", "2026-04-01"), 31); // over DST start
});

test("weekday and weekRange (Monday first)", () => {
  assert.equal(weekday("2026-01-05"), 0); // Monday
  assert.equal(weekday("2026-01-11"), 6); // Sunday
  assert.deepEqual(weekRange("2026-01-05"), { start: "2026-01-05", end: "2026-01-11" });
  assert.deepEqual(weekRange("2026-01-11"), { start: "2026-01-05", end: "2026-01-11" });
  assert.deepEqual(weekRange("2026-01-01"), { start: "2025-12-29", end: "2026-01-04" });
});

test("lastNDays", () => {
  assert.deepEqual(lastNDays("2026-03-02", 3), ["2026-02-28", "2026-03-01", "2026-03-02"]);
  assert.equal(lastNDays("2026-03-02", 35).length, 35);
  assert.deepEqual(lastNDays("2026-03-02", 0), []);
});
