/**
 * CC 1.1 — mobile/src/repositories/workoutSessions.ts
 *
 * JOB:    Finished workouts with every set; last sets for an exercise; sessions by date.
 * READS:  workout_sessions, session_sets
 * WRITES: workout_sessions, session_sets
 * NOTES:  Finishing a workout: insert session + sets, clear active_workout, recompute daily summary — in ONE transaction.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */
