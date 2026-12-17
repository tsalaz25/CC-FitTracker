/**
 * CC 1.1 — mobile/app/_layout.tsx
 *
 * JOB:    Root layout. Opens the database, runs migrations, sets up the theme and the navigation stack.
 * READS:  db/client, db/migrations, state/settingsStore (theme)
 * WRITES: Nothing directly (migrations may create tables)
 * NOTES:  Shows a splash/loading view until the DB is ready. Every screen renders inside this.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */
