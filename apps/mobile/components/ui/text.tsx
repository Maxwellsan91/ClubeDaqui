import { StyleSheet, Text as NativeText, type TextProps } from "react-native";
import { type, useTheme, type Theme } from "../../lib/theme";

type Props = TextProps & {
  variant?: keyof typeof type;
  color?: keyof Theme["colors"];
};

const headings = new Set(["display", "title", "heading"]);

export function Text({
  variant = "body",
  color = "text",
  style,
  ...props
}: Props) {
  const { colors } = useTheme();
  const heading = headings.has(variant);
  return (
    <NativeText
      accessibilityRole={heading ? "header" : undefined}
      {...props}
      style={[
        type[variant],
        heading && styles.heading,
        { color: colors[color] },
        style,
      ]}
    />
  );
}

// The serif draws small old-style figures by default, which makes offers such
// as "50%" hard to read.
const styles = StyleSheet.create({
  heading: { fontVariant: ["lining-nums"] },
});
