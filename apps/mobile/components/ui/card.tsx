import { StyleSheet, View, type ViewProps } from "react-native";
import { radius, space, useStyles, type Theme } from "../../lib/theme";

type Props = ViewProps & { tone?: "surface" | "inverse" };

export function Card({ tone = "surface", style, ...props }: Props) {
  const styles = useStyles(createStyles);
  return <View {...props} style={[styles.card, styles[tone], style]} />;
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { overflow: "hidden", borderRadius: radius.md, padding: space.lg },
    surface: {
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    inverse: { padding: space.xl, backgroundColor: colors.inverse },
  });
