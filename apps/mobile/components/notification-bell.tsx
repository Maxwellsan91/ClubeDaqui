import { useCallback } from "react";
import { router, useFocusEffect } from "expo-router";
import { AppState, Pressable, StyleSheet, View } from "react-native";
import {
  isNew,
  refreshAnnouncements,
  useAnnouncements,
} from "../lib/announcements";
import { radius, touch, useStyles, type Theme } from "../lib/theme";
import { Icon, Text } from "./ui";

export function NotificationBell() {
  const styles = useStyles(createStyles);
  const { items = [], seenAt } = useAnnouncements();
  const count = items.filter((item) => isNew(item, seenAt)).length;

  // On every visit, and when the person comes back to the app.
  useFocusEffect(
    useCallback(() => {
      void refreshAnnouncements();
      const listener = AppState.addEventListener("change", (status) => {
        if (status === "active") void refreshAnnouncements();
      });
      return () => listener.remove();
    }, []),
  );

  return (
    <Pressable
      accessibilityLabel={
        count > 0 ? `Notificações, ${count} por ver` : "Notificações"
      }
      accessibilityRole="button"
      onPress={() => router.push("/notificacoes")}
      style={styles.button}
    >
      <View style={styles.circle}>
        <Icon name="bell" color="onInverse" size={18} />
      </View>
      {count > 0 && (
        <View style={styles.badge}>
          <Text variant="label" maxFontSizeMultiplier={1} style={styles.count}>
            {count > 9 ? "9+" : count}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    button: {
      width: touch,
      height: touch,
      alignItems: "center",
      justifyContent: "center",
    },
    circle: {
      width: 36,
      height: 36,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
      backgroundColor: "rgba(18,27,21,0.6)",
    },
    badge: {
      position: "absolute",
      top: 0,
      right: 0,
      minWidth: 20,
      height: 20,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 5,
      borderRadius: radius.full,
      backgroundColor: colors.action,
    },
    count: { color: colors.onAction, fontSize: 12, lineHeight: 16 },
  });
