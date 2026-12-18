/**
 * CC 1.1 — mobile/app/eat/add-food.tsx
 *
 * JOB:    Search for a food and log an amount to a meal.
 * READS:  services/foodSearch (My Foods first, then server)
 * WRITES: repositories/foodLog (new entry), repositories/myFoods (cache searched food) → triggers domain/dailySummary
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import { ScreenStub } from "../../src/components/ScreenStub.tsx";

export default () => <ScreenStub title="ADD FOOD" />;
