/**
 * CC 1.1 — mobile/app/track/index.tsx
 *
 * JOB:    TRACK SCREEN. Weekly stats, 35-day history, graphs (weight, calories, volume), PRs, 'log today's weight'.
 * READS:  repositories/dailySummaries, domain/personalRecords, repositories/bodyWeight
 * WRITES: repositories/bodyWeight (log weight) → triggers domain/dailySummary
 * NOTES:  35 days is only the display window; all history is kept.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import { ScreenStub } from "../../src/components/ScreenStub.tsx";

export default () => <ScreenStub title="TRACK" />;
