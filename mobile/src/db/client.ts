/**
 * CC 1.1 — mobile/src/db/client.ts
 *
 * JOB:    Opens the SQLite database (expo-sqlite) and exports the Drizzle instance used by every repository.
 * READS:  db/schema
 * WRITES: —
 * NOTES:  Single connection for the whole app. Enable WAL + foreign keys here.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */
