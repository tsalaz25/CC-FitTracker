/**
 * CC 1.1 — mobile/app/targets/workout/[id].tsx
 *
 * JOB:    MAKE WORKOUT (layout pending). Create/edit one of up to 8 workout templates. id = 'new' for a new one.
 * READS:  repositories/workoutTemplates, services/exerciseSearch
 * WRITES: repositories/workoutTemplates
 * NOTES:  Enforce the 8-template limit here and in the repository.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import { ScreenStub } from "../../../src/components/ScreenStub.tsx";

export default () => <ScreenStub title="MAKE WORKOUT" />;
