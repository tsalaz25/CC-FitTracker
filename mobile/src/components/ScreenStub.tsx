/**
 * CC 1.1 — mobile/src/components/ScreenStub.tsx
 *
 * JOB:    Placeholder body for screens that aren't built yet: top bar + "coming soon".
 * READS:  props: title
 * WRITES: —
 * NOTES:  Delete once every screen is real.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, fontSize, spacing } from "../theme/tokens.ts";
import { HeaderBar } from "./HeaderBar.tsx";

export function ScreenStub({ title }: { title: string }) {
  return (
    <SafeAreaView style={styles.screen}>
      <HeaderBar title={title} />
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.sub}>Coming soon</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  body: { flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.sm },
  title: { color: colors.text, fontSize: fontSize.xl, fontWeight: "700" },
  sub: { color: colors.textDim, fontSize: fontSize.md },
});
