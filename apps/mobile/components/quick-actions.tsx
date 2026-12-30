import { Alert, Linking, Pressable, StyleSheet, View } from "react-native";
import { radius, space, touch, useStyles, type Theme } from "../lib/theme";
import { Icon, Text, type IconName } from "./ui";

export type QuickAction = { title: string; icon: IconName; url: string };

export function QuickActions({ actions }: { actions: QuickAction[] }) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.row}>
      {actions.map(({ title, icon, url }) => (
        <Pressable
          key={title}
          accessibilityLabel={title}
          accessibilityRole="link"
          onPress={() => {
            Linking.openURL(url).catch(() =>
              Alert.alert(
                "Não foi possível abrir",
                url.replace(/^(tel:|https:\/\/)/, ""),
              ),
            );
          }}
          style={({ pressed }) => [styles.action, pressed && styles.pressed]}
        >
          <Icon name={icon} color="accent" size={22} />
          <Text variant="small">{title}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { flexDirection: "row", gap: space.sm },
    action: {
      flex: 1,
      minHeight: touch,
      alignItems: "center",
      gap: space.xs,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
      paddingVertical: space.md,
    },
    pressed: { backgroundColor: colors.surfaceMuted },
  });
