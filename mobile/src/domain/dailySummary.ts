/**
 * CC 1.1 — mobile/src/domain/dailySummary.ts
 *
 * JOB:    DAILY SUMMARY UPDATE. recompute(date): totals that day's food, workout, volume, weight and upserts one row.
 * READS:  repositories/foodLog, repositories/workoutSessions, repositories/bodyWeight
 * WRITES: repositories/dailySummaries
 * NOTES:  The only domain file that touches repositories, because it IS the 'runs on every save' step.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */
