/**
 * CC 1.1 — mobile/src/components/MacroRings.tsx
 *
 * JOB:    Calorie / protein / carbs / fat rings.
 * READS:  props: eaten + target per macro
 * WRITES: —
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

import { StyleSheet, Text, View } from "react-native";
import type { Macros } from "../domain/types.ts";
import { colors, fontSize } from "../theme/tokens.ts";

const RINGS = [
  { key: "calories", color: colors.calories },
  { key: "protein", color: colors.protein },
  { key: "carbs", color: colors.carbs },
  { key: "fat", color: colors.fat },
] as const;

const RING = 6; // ring thickness
const GAP = 2;

// shortcut: full circles that brighten with progress, not real progress arcs. Swap in react-native-svg arcs when the EAT screen gets real data.
export function MacroRings({ eaten, target, size = 100 }: { eaten: Macros; target: Macros; size?: number }) {
  return (
    <View style={{ width: size, height: size }} accessible accessibilityLabel={`${eaten.calories} of ${target.calories} calories`}>
      {RINGS.map(({ key, color }, i) => {
        const d = size - i * 2 * (RING + GAP);
        const progress = target[key] > 0 ? Math.min(eaten[key] / target[key], 1) : 0;
        return (
          <View
            key={key}
            style={[
              styles.ring,
              { width: d, height: d, borderRadius: d / 2, borderColor: color, opacity: 0.25 + 0.75 * progress, top: (size - d) / 2, left: (size - d) / 2 },
            ]}
          />
        );
      })}
      <View style={styles.center}>
        <Text style={styles.kcal}>{Math.round(eaten.calories)}</Text>
        <Text style={styles.unit}>kcal</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: { position: "absolute", borderWidth: RING },
  center: { ...StyleSheet.absoluteFill, alignItems: "center", justifyContent: "center" },
  kcal: { color: colors.text, fontSize: fontSize.sm, fontWeight: "700" },
  unit: { color: colors.textDim, fontSize: 9 },
});
