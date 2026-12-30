import { useState } from "react";
import { StyleSheet, TextInput, View, type TextInputProps } from "react-native";
import {
  radius,
  space,
  touch,
  type,
  useStyles,
  useTheme,
  type Theme,
} from "../../lib/theme";
import { Text } from "./text";

type Props = TextInputProps & {
  label: string;
  // For fields whose purpose is already clear, such as search.
  hideLabel?: boolean;
};

export function TextField({ label, hideLabel, style, ...props }: Props) {
  const { colors, dark } = useTheme();
  const styles = useStyles(createStyles);
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.field}>
      {!hideLabel && <Text variant="label">{label}</Text>}
      <TextInput
        accessibilityLabel={label}
        keyboardAppearance={dark ? "dark" : "light"}
        placeholderTextColor={colors.textMuted}
        selectionColor={colors.accent}
        {...props}
        onBlur={(event) => {
          setFocused(false);
          props.onBlur?.(event);
        }}
        onFocus={(event) => {
          setFocused(true);
          props.onFocus?.(event);
        }}
        style={[styles.input, focused && styles.focused, style]}
      />
    </View>
  );
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    field: { gap: space.sm },
    input: {
      minHeight: touch,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.sm,
      backgroundColor: colors.surface,
      paddingHorizontal: space.lg,
      paddingVertical: space.md,
      color: colors.text,
      fontFamily: type.body.fontFamily,
      fontSize: type.body.fontSize,
    },
    focused: { borderColor: colors.accent },
  });
