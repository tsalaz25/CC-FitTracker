/**
 * CC 1.1 — mobile/app/train/active.tsx
 *
 * JOB:    ACTIVE WORKOUT (layout pending). Log sets as you go, rest timer, last time's sets for each exercise, finish/discard.
 * READS:  state/activeWorkoutStore, repositories/workoutSessions (last time's sets), services/exerciseSearch (swap/add exercise)
 * WRITES: state/activeWorkoutStore → repositories/activeWorkout (after every set); on finish → repositories/workoutSessions → triggers domain/dailySummary
 * NOTES:  Cardio / Hyrox / interval use different set fields — see OPEN DECISION 4.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import { ScreenStub } from "../../src/components/ScreenStub.tsx";

export default () => <ScreenStub title="ACTIVE WORKOUT" />;
