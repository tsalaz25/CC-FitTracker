/**
 * CC 1.1 — mobile/src/state/activeWorkoutStore.ts
 *
 * JOB:    In-memory active workout (current exercise, sets, timer).
 * READS:  repositories/activeWorkout (resume)
 * WRITES: repositories/activeWorkout (after every set)
 * NOTES:  Mirror of the active_workout row so the screen is fast; the DB row is the source of truth after a crash.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */
