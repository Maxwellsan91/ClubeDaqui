import { useMemo } from "react";
import { useColorScheme } from "react-native";

// Design tokens for the mobile app. The colors match the website theme in
// apps/web/src/app/globals.css. Screens should only use these roles, never raw
// values, so both appearances stay correct.
const light = {
  background: "#fdfbf6",
  surface: "#ffffff",
  surfaceMuted: "#f6f0e4",
  border: "#e4dfd2",
  text: "#243029",
  textMuted: "#5a6e5c",
  accent: "#743b40",
  action: "#b58b4a",
  onAction: "#1b241f",
  // Brand-dark surface: savings card, redemption code and selected filters.
  inverse: "#243029",
  onInverse: "#fdfbf6",
  onInverseMuted: "#d7d2c6",
  onInverseAccent: "#d5b16e",
  inverseTrack: "#46554b",
  // Opening screen, the same in both appearances. Matches the color in
  // SplashScreen.storyboard and AppDelegate.swift, so nothing flashes.
  splash: "#243029",
  // Pull-to-refresh spinner. iOS darkens this tint, and it shows as #cd882d, the
  // gold of "Daqui" in the logo.
  refresh: "#e5ba6b",
};
type Colors = typeof light;
const dark: Colors = {
  background: "#0d120f",
  surface: "#18221b",
  surfaceMuted: "#202e23",
  border: "#2f3f33",
  text: "#e4eae4",
  textMuted: "#a8bba8",
  accent: "#e8837d",
  action: "#d4a055",
  onAction: "#1b241f",
  inverse: "#2a3d2f",
  onInverse: "#fdfbf6",
  onInverseMuted: "#d7d2c6",
  onInverseAccent: "#d5b16e",
  inverseTrack: "#4a5f50",
  splash: "#243029",
  refresh: "#e5ba6b",
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 40 } as const;

// Fields use sm, cards use md, and buttons and filters are fully rounded.
export const radius = { sm: 12, md: 18, full: 999 } as const;

// Smallest comfortable touch target.
export const touch = 48;

export const fonts = {
  display: "CormorantGaramond_700Bold",
  regular: "DMSans_400Regular",
  semibold: "DMSans_600SemiBold",
  bold: "DMSans_700Bold",
} as const;

export const type = {
  display: { fontFamily: fonts.display, fontSize: 44, lineHeight: 46 },
  title: { fontFamily: fonts.display, fontSize: 36, lineHeight: 40 },
  heading: { fontFamily: fonts.display, fontSize: 26, lineHeight: 31 },
  subheading: { fontFamily: fonts.semibold, fontSize: 17, lineHeight: 23 },
  body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24 },
  label: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 20 },
  small: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 20 },
  // Money, counts and codes: figures that line up with each other.
  figure: { fontFamily: fonts.bold, fontSize: 40, lineHeight: 46 },
  figureSmall: { fontFamily: fonts.bold, fontSize: 26, lineHeight: 32 },
} as const;

export type Theme = { dark: boolean; colors: Colors };
const themes: Record<"light" | "dark", Theme> = {
  light: { dark: false, colors: light },
  dark: { dark: true, colors: dark },
};

export function useTheme(): Theme {
  return themes[useColorScheme() === "dark" ? "dark" : "light"];
}

// Pass a function declared outside the component, so it only runs again when
// the appearance changes.
export function useStyles<T>(create: (theme: Theme) => T): T {
  const theme = useTheme();
  return useMemo(() => create(theme), [create, theme]);
}
