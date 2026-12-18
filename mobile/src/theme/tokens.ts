/**
 * CC 1.1 — mobile/src/theme/tokens.ts
 *
 * JOB:    Colors, spacing, font sizes, radii. Dark theme first (matches the layouts).
 * READS:  —
 * WRITES: —
 * NOTES:  Visual themes are a finishing-touch item; keep all colors here so they're swappable.
 *
 * Schema: schema/CC_Schema1.1.png + CC_Notes1.1.md
 */

export const colors = {
  background: "#121212",
  surface: "#2A2A2A", // cards and the top bar
  border: "#5A5A5A",
  slot: "#000000", // the black picture boxes in the layouts
  text: "#FFFFFF",
  textDim: "#A0A0A0",
  calories: "#FF6B5A",
  protein: "#4DA3FF",
  carbs: "#FFC94D",
  fat: "#7BD88F",
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };
export const radius = { md: 12, lg: 20 };
export const fontSize = { sm: 12, md: 16, lg: 22, xl: 28 };
