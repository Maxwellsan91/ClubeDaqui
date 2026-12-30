import { Pressable, StyleSheet } from "react-native";
import { radius, space, touch, useStyles, type Theme } from "../../lib/theme";
import { Text } from "./text";

type Props = { title: string; selected: boolean; onPress: () => void };

export function Chip({ title, selected, onPress }: Props) {
  const styles = useStyles(createStyles);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
    >
      <Text variant="label" color={selected ? "onInverse" : "text"}>
        {title}
      </Text>
    </Pressable>
  );
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    chip: {
      minHeight: touch,
      justifyContent: "center",
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.full,
      backgroundColor: colors.surface,
      paddingHorizontal: space.lg,
    },
    selected: { borderColor: colors.inverse, backgroundColor: colors.inverse },
    pressed: { opacity: 0.75 },
  });
