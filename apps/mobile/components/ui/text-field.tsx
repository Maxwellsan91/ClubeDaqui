import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";
import {
  radius,
  space,
  touch,
  type,
  useStyles,
  useTheme,
  type Theme,
} from "../../lib/theme";
import { Icon } from "./icon";
import { Text } from "./text";

type Props = TextInputProps & {
  label: string;
  // For fields whose purpose is already clear, such as search.
  hideLabel?: boolean;
};

// Password fields (secureTextEntry) get a button to show what was typed.
export function TextField({
  label,
  hideLabel,
  secureTextEntry,
  style,
  ...props
}: Props) {
  const { colors, dark } = useTheme();
  const styles = useStyles(createStyles);
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  return (
    <View style={styles.field}>
      {!hideLabel && <Text variant="label">{label}</Text>}
      <View>
        <TextInput
          accessibilityLabel={label}
          keyboardAppearance={dark ? "dark" : "light"}
          placeholderTextColor={colors.textMuted}
          selectionColor={colors.accent}
          {...(secureTextEntry && {
            autoCapitalize: "none",
            autoCorrect: false,
            spellCheck: false,
          })}
          {...props}
          secureTextEntry={secureTextEntry && !revealed}
          onBlur={(event) => {
            setFocused(false);
            props.onBlur?.(event);
          }}
          onFocus={(event) => {
            setFocused(true);
            props.onFocus?.(event);
          }}
          style={[
            styles.input,
            focused && styles.focused,
            secureTextEntry && styles.withButton,
            style,
          ]}
        />
        {secureTextEntry && (
          <Pressable
            accessibilityLabel={
              revealed ? "Ocultar palavra-passe" : "Mostrar palavra-passe"
            }
            accessibilityRole="button"
            onPress={() => setRevealed(!revealed)}
            style={styles.reveal}
          >
            <Icon name={revealed ? "hide" : "show"} color="textMuted" />
          </Pressable>
        )}
      </View>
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
    withButton: { paddingRight: touch + space.sm },
    reveal: {
      position: "absolute",
      top: 0,
      right: 0,
      bottom: 0,
      width: touch,
      alignItems: "center",
      justifyContent: "center",
    },
    focused: { borderColor: colors.accent },
  });
