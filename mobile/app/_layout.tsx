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

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { colors } from "../src/theme/tokens.ts";

// shortcut: no database, migrations or theme store yet; add them here when db/client.ts is built.
export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} />
    </>
  );
}
