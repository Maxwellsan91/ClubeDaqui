import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import { Pressable, RefreshControl, StyleSheet, View } from "react-native";
import { SignIn } from "../../../components/sign-in";
import {
  BackButton,
  Icon,
  LoadingScreen,
  Message,
  Screen,
  Skeleton,
  Text,
} from "../../../components/ui";
import {
  isNew,
  markNotificationsSeen,
  refreshNotifications,
  useNotifications,
  type Notification,
} from "../../../lib/notifications";
import { useAuth } from "../../../lib/auth";
import { shortDate } from "../../../lib/format";
import { radius, space, useStyles, useTheme } from "../../../lib/theme";
import type { Theme } from "../../../lib/theme";

export default function NotificationsScreen() {
  const { session, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!session) return <SignIn />;
  return <Notifications />;
}

function Notifications() {
  const { colors } = useTheme();
  const { items, failed, seenAt } = useNotifications();
  // What was new on opening keeps its mark until the person leaves.
  const [seenBefore] = useState(seenAt);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      void refreshNotifications().then(markNotificationsSeen);
    }, []),
  );

  return (
    <Screen
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          tintColor={colors.accent}
          onRefresh={() => {
            setRefreshing(true);
            void refreshNotifications().then(() => {
              markNotificationsSeen();
              setRefreshing(false);
            });
          }}
        />
      }
    >
      <BackButton fallback="/(tabs)/(inicio)/inicio" />
      <Text variant="title">Notificações</Text>
      {failed && items && (
        <Text variant="small" color="accent">
          Não foi possível atualizar. Puxe para baixo para tentar novamente.
        </Text>
      )}
      {items?.map((item) => (
        <Item key={item.id} item={item} unseen={isNew(item, seenBefore)} />
      ))}
      {items?.length === 0 && (
        <Message
          title="Sem notificações"
          body="As novidades do Clube e os benefícios que usar aparecem aqui."
        />
      )}
      {!items &&
        (failed ? (
          <Message
            title="Sem ligação"
            body="Não foi possível carregar as notificações."
            action={{
              title: "Tentar novamente",
              onPress: () =>
                void refreshNotifications().then(markNotificationsSeen),
            }}
          />
        ) : (
          [0, 1, 2].map((row) => (
            <Skeleton key={row} style={styles.placeholder} />
          ))
        ))}
    </Screen>
  );
}

function Item({ item, unseen }: { item: Notification; unseen: boolean }) {
  const styles = useStyles(createStyles);
  const { action } = item;
  function open() {
    if (!action) return;
    if ("partner" in action) router.push(`/explorar/${action.partner}`);
    else
      router.push({
        pathname: "/poupancas",
        params: { registar: action.visit },
      });
  }
  return (
    <Pressable
      accessible
      accessibilityRole={action ? "button" : undefined}
      disabled={!action}
      onPress={open}
      style={[styles.item, unseen && styles.unseen]}
    >
      <Text variant="small" color="textMuted">
        {unseen ? "Nova · " : ""}
        {shortDate(item.date)}
      </Text>
      <Text variant="subheading">{item.title}</Text>
      <Text>{item.body}</Text>
      {action && (
        <View style={styles.link}>
          <Text variant="label" color="accent">
            {action.label}
          </Text>
          <Icon name="forward" color="accent" size={12} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.md },
  placeholder: { height: 110, borderRadius: radius.md },
});

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    item: {
      gap: space.xs,
      padding: space.lg,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
    },
    unseen: { borderColor: colors.action },
    link: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.xs,
      marginTop: space.xs,
    },
  });
