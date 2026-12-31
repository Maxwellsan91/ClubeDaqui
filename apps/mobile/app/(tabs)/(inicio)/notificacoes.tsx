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
  markAnnouncementsSeen,
  refreshAnnouncements,
  useAnnouncements,
  type Announcement,
} from "../../../lib/announcements";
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
  const { items, failed, seenAt } = useAnnouncements();
  // What was new on opening keeps its mark until the person leaves.
  const [seenBefore] = useState(seenAt);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      void refreshAnnouncements().then(markAnnouncementsSeen);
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
            void refreshAnnouncements().then(() => {
              markAnnouncementsSeen();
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
          title="Sem novidades"
          body="Quando houver novidades do Clube, aparecem aqui."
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
                void refreshAnnouncements().then(markAnnouncementsSeen),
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

function Item({ item, unseen }: { item: Announcement; unseen: boolean }) {
  const styles = useStyles(createStyles);
  const { business } = item;
  return (
    <Pressable
      accessible
      accessibilityRole={business ? "button" : undefined}
      disabled={!business}
      onPress={() => business && router.push(`/explorar/${business.slug}`)}
      style={[styles.item, unseen && styles.unseen]}
    >
      <Text variant="small" color="textMuted">
        {unseen ? "Nova · " : ""}
        {shortDate(item.publishedAt)}
      </Text>
      <Text variant="subheading">{item.title}</Text>
      <Text>{item.body}</Text>
      {business && (
        <View style={styles.link}>
          <Text variant="label" color="accent">
            Ver {business.name}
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
