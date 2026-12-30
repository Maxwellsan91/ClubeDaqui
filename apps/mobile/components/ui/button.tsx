import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  type PressableProps,
} from "react-native";
import { radius, space, touch, useStyles, useTheme } from "../../lib/theme";
import type { Theme } from "../../lib/theme";
import { Text } from "./text";

const titleColors = {
  primary: "onAction",
  secondary: "text",
  plain: "accent",
  onPhoto: "onInverse",
} as const;

type Props = Omit<PressableProps, "children" | "style"> & {
  title: string;
  // One primary per screen; secondary for the rest; plain for quiet links.
  variant?: "primary" | "secondary" | "plain" | "onPhoto";
  loading?: boolean;
};

export function Button({
  title,
  variant = "primary",
  loading = false,
  disabled,
  ...props
}: Props) {
  const { colors } = useTheme();
  const styles = useStyles(createStyles);
  const color = titleColors[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ busy: loading, disabled: loading || !!disabled }}
      {...props}
      disabled={loading || disabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
        disabled && !loading && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors[color]} />
      ) : (
        <Text variant="label" color={color} style={styles.title}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    base: {
      minHeight: touch,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
      paddingHorizontal: space.xl,
      paddingVertical: space.md,
    },
    primary: { backgroundColor: colors.action },
    secondary: { borderWidth: 1, borderColor: colors.textMuted },
    onPhoto: { borderWidth: 1, borderColor: colors.onInverseMuted },
    plain: { paddingHorizontal: space.sm },
    pressed: { opacity: 0.75 },
    disabled: { opacity: 0.45 },
    title: { textAlign: "center" },
  });
