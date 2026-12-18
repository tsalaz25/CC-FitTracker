/**
 * CC 1.1 — mobile/src/components/HomeCard.tsx
 *
 * JOB:    The card used on the Home screen (full-width or half-width).
 * READS:  props: title, size, children, onPress
 * WRITES: —
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fontSize, radius, spacing } from "../theme/tokens.ts";

type Props = { title: string; size: "full" | "half"; onPress: () => void; children: ReactNode };

/** children = the picture on the left (rings, icon, graph). */
export function HomeCard({ title, size, onPress, children }: Props) {
  const half = size === "half";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [styles.card, half ? styles.half : styles.full, pressed && styles.pressed]}
    >
      <View style={styles.visual}>{children}</View>
      <Text style={[styles.title, half && styles.titleHalf]} numberOfLines={1} adjustsFontSizeToFit>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.md,
  },
  full: { flex: 1 },
  half: { flex: 1, paddingVertical: spacing.sm },
  pressed: { opacity: 0.7 },
  visual: { alignItems: "center", justifyContent: "center" },
  title: { flex: 1, textAlign: "center", color: colors.text, fontSize: fontSize.xl, fontWeight: "600" },
  titleHalf: { fontSize: fontSize.md },
});
