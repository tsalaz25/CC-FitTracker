/**
 * CC 1.1 — mobile/app/index.tsx
 *
 * JOB:    HOME SCREEN. Five cards: EAT (macro rings), TRAIN (today's workout), TRACK (weekly stats), TARGETS, SETTINGS.
 * READS:  hooks/useTodaysPlan, hooks/useWeekStats (Daily Summaries)
 * WRITES: —
 * NOTES:  Navigation only + read-only cards. Reaching every other screen starts here.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { HeaderBar } from "../src/components/HeaderBar.tsx";
import { HomeCard } from "../src/components/HomeCard.tsx";
import { MacroRings } from "../src/components/MacroRings.tsx";
import type { Macros } from "../src/domain/types.ts";
import { colors, radius, spacing } from "../src/theme/tokens.ts";

// shortcut: fake numbers until hooks/useTodaysPlan and Daily Summaries are built.
const EATEN: Macros = { calories: 1450, protein: 110, carbs: 140, fat: 45 };
const TARGET: Macros = { calories: 2500, protein: 180, carbs: 250, fat: 80 };

/** Black picture box from the layout, holding an icon for now. */
function Slot({ icon, size }: { icon: keyof typeof Ionicons.glyphMap; size: number }) {
  return (
    <View style={[styles.slot, { width: size, height: size }]}>
      <Ionicons name={icon} size={size * 0.5} color={colors.text} />
    </View>
  );
}

export default function Home() {
  return (
    <SafeAreaView style={styles.screen}>
      <HeaderBar />
      <HomeCard title="EAT" size="full" onPress={() => router.push("/eat")}>
        <MacroRings eaten={EATEN} target={TARGET} />
      </HomeCard>
      <HomeCard title="TRAIN" size="full" onPress={() => router.push("/train")}>
        <Slot icon="barbell" size={100} />
      </HomeCard>
      <HomeCard title="TRACK" size="full" onPress={() => router.push("/track")}>
        <Slot icon="stats-chart" size={100} />
      </HomeCard>
      <View style={styles.row}>
        <HomeCard title="TARGETS" size="half" onPress={() => router.push("/targets")}>
          <Slot icon="locate" size={64} />
        </HomeCard>
        <HomeCard title="SETTINGS" size="half" onPress={() => router.push("/settings")}>
          <Slot icon="settings-sharp" size={64} />
        </HomeCard>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: spacing.lg, gap: spacing.md },
  row: { flexDirection: "row", gap: spacing.md, flex: 0.7 },
  slot: {
    backgroundColor: colors.slot,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
});
