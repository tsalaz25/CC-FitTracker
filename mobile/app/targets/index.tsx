/**
 * CC 1.1 — mobile/app/targets/index.tsx
 *
 * JOB:    TARGETS SCREEN. Edit the split cycle, macro targets (static or per split day), and see the workout grid.
 * READS:  repositories/planRules, repositories/workoutTemplates
 * WRITES: repositories/planRules
 * NOTES:  Saves RULES only. Today's Plan is calculated elsewhere (domain/todaysPlan).
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import { ScreenStub } from "../../src/components/ScreenStub.tsx";

export default () => <ScreenStub title="TARGETS" />;
