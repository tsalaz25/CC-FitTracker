/**
 * CC 1.1 — mobile/src/components/HeaderBar.tsx
 *
 * JOB:    Top bar on every screen: logo, screen title, Home button.
 * READS:  props: title
 * WRITES: — (navigates home)
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fontSize, radius, spacing } from "../theme/tokens.ts";

export function HeaderBar({ title }: { title?: string }) {
  return (
    <View style={styles.bar}>
      <View style={styles.left}>
        <Ionicons name="barbell" size={22} color={colors.text} />
        <Text style={styles.logo}>FitTracker</Text>
        {title ? <Text style={styles.title}>· {title}</Text> : null}
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Home"
        hitSlop={12}
        onPress={() => router.canDismiss() && router.dismissAll()} // Home is the bottom of the stack
      >
        <Ionicons name="home" size={24} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  left: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  logo: { color: colors.text, fontSize: fontSize.md, fontWeight: "700" },
  title: { color: colors.textDim, fontSize: fontSize.md },
});
