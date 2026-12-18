/**
 * CC 1.1 — mobile/app/train/index.tsx
 *
 * JOB:    TRAIN SCREEN. Shows today's planned workout with Start; 'Start Other Workout' picks another template; recent workouts list.
 * READS:  hooks/useTodaysPlan, repositories/workoutTemplates, repositories/workoutSessions (recent)
 * WRITES: state/activeWorkoutStore (start) → navigates to train/active
 * NOTES:  If an Active Workout already exists (app was closed mid-workout), offer Resume instead of Start.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import { ScreenStub } from "../../src/components/ScreenStub.tsx";

export default () => <ScreenStub title="TRAIN" />;
