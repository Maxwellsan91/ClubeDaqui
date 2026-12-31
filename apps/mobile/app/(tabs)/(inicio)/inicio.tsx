import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import { Pressable, RefreshControl, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BenefitGrid, type Benefit } from "../../../components/benefit-grid";
import { NotificationBell } from "../../../components/notification-bell";
import { RecordSavings } from "../../../components/record-savings";
import { SavingsFigure } from "../../../components/savings-figure";
import { SignIn } from "../../../components/sign-in";
import { HomeSkeleton } from "../../../components/skeletons";
import {
  Button,
  Card,
  Icon,
  LightStatusBar,
  Logo,
  Message,
  PhotoBanner,
  Screen,
  Text,
} from "../../../components/ui";
import { refreshAnnouncements } from "../../../lib/announcements";
import { apiFetch } from "../../../lib/api";
import { useAuth } from "../../../lib/auth";
import { euros, shortDate } from "../../../lib/format";
import {
  membership,
  membershipPrice,
  type Summary,
} from "../../../lib/membership";
import type { Place } from "../../../lib/place-image";
import { totalSaved, type Redemption } from "../../../lib/savings";
import { space, useStyles, useTheme } from "../../../lib/theme";
import type { Theme } from "../../../lib/theme";

type Dashboard = {
  summary: Summary;
  redemptions: Redemption[];
  benefits: Benefit[];
  places: Map<string, Place>;
};

export default function MemberHomeScreen() {
  const { session } = useAuth();
  if (!session) return <SignIn />;
  return <MemberDashboard />;
}

function MemberDashboard() {
  const { colors } = useTheme();
  const styles = useStyles(createStyles);
  const insets = useSafeAreaInsets();
  const [data, setData] = useState<Dashboard>();
  const [failed, setFailed] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const [summary, redemptions, benefits, places] = await Promise.all([
        apiFetch<{ data: Summary }>("/api/me/summary"),
        apiFetch<{ data: Redemption[] }>("/api/me/redemptions"),
        apiFetch<{ data: Benefit[] }>("/api/benefits"),
        // Only used for categories and images, so carry on without it.
        apiFetch<{ data?: Place[] }>("/api/businesses").catch(() => null),
      ]);
      setData({
        summary: summary.data,
        redemptions: redemptions.data,
        benefits: benefits.data,
        places: new Map(places?.data?.map((item) => [item.slug, item])),
      });
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setRefreshing(false);
    }
  }, []);

  // Reload on every visit, so a benefit used elsewhere shows up here.
  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  if (!data && !failed) return <HomeSkeleton />;
  if (!data)
    return (
      <Screen centered>
        <Message
          title="Sem ligação"
          body="Não foi possível carregar a sua área."
          action={{
            title: "Tentar novamente",
            onPress: () => {
              setFailed(false);
              void load();
            },
          }}
        />
      </Screen>
    );

  const { summary, redemptions, benefits, places } = data;
  const firstName = summary.fullName?.trim().split(/\s+/)[0];
  const { active } = membership(summary);
  const pending = redemptions.filter((item) => !item.financial);
  const recorded = redemptions.filter((item) => item.financial);
  const saved = totalSaved(recorded);
  const price = summary.subscriptionPrice ?? membershipPrice;

  return (
    <Screen
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          tintColor={colors.accent}
          onRefresh={() => {
            setRefreshing(true);
            void load();
            void refreshAnnouncements();
          }}
        />
      }
    >
      <LightStatusBar />
      <View>
        <PhotoBanner
          style={[styles.banner, { paddingTop: insets.top + space.md }]}
        >
          <View style={styles.sectionHeader}>
            <Logo onPhoto />
            <NotificationBell />
          </View>
          <View>
            <Text variant="title" color="onInverse">
              Olá, {firstName ?? "membro"}.
            </Text>
            <Pressable
              accessibilityHint="Abre a sua adesão"
              accessibilityRole="button"
              hitSlop={space.md}
              onPress={() => router.push("/adesao")}
              style={styles.membership}
            >
              <Text color="onInverseMuted">
                {active
                  ? summary.validUntil
                    ? `Adesão ativa até ${shortDate(summary.validUntil)}`
                    : "Adesão ativa"
                  : "Sem adesão ativa"}
              </Text>
              <Icon name="forward" color="onInverseMuted" size={12} />
            </Pressable>
          </View>
        </PhotoBanner>
        <Pressable
          accessibilityHint="Abre as suas poupanças"
          accessibilityRole="button"
          onPress={() => router.push("/poupancas")}
          style={styles.savings}
        >
          <Card tone="inverse" style={styles.savingsCard}>
            <View style={styles.sectionHeader}>
              <Text variant="label" color="onInverseAccent">
                Poupança acumulada
              </Text>
              <Icon name="forward" color="onInverseMuted" size={14} />
            </View>
            <SavingsFigure saved={saved} price={active ? price : undefined} />
          </Card>
        </Pressable>
      </View>
      {failed && (
        <Text variant="small" color="accent">
          Não foi possível atualizar. Puxe para baixo para tentar novamente.
        </Text>
      )}

      {pending.length > 0 && (
        <View style={styles.section}>
          <View>
            <Text variant="heading">Quanto poupou?</Text>
            <Text variant="small" color="textMuted">
              Registe o valor das visitas em que usou um benefício.
            </Text>
          </View>
          {pending.map((item) => (
            <RecordSavings
              key={item.id}
              redemption={item}
              onSaved={() => void load()}
            />
          ))}
        </View>
      )}

      {benefits.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="heading">Benefícios</Text>
            <Button
              title="Explorar"
              variant="plain"
              onPress={() => router.navigate("/(tabs)/(explorar)/explorar")}
            />
          </View>
          <BenefitGrid benefits={benefits} places={places} />
        </View>
      )}

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text variant="heading">Últimas poupanças</Text>
          <Button
            title="Ver tudo"
            variant="plain"
            onPress={() => router.push("/poupancas")}
          />
        </View>
        {recorded.length === 0 ? (
          <Text color="textMuted">
            Ainda não registou poupanças. Use um benefício para começar.
          </Text>
        ) : (
          <Card style={styles.history}>
            {recorded.slice(0, 5).map((item, index) => (
              <View
                key={item.id}
                style={[styles.row, index > 0 && styles.rowBorder]}
              >
                <View style={styles.rowText}>
                  <Text variant="subheading">{item.businessName}</Text>
                  <Text variant="small" color="textMuted">
                    {shortDate(item.redeemedAt)}
                  </Text>
                </View>
                <Text variant="subheading">
                  {euros(item.financial?.discountAmount ?? 0)}
                </Text>
              </View>
            ))}
          </Card>
        )}
      </View>
    </Screen>
  );
}

// How far the savings card climbs over the photo.
const overlap = 56;

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    content: { gap: space.xl, paddingTop: 0 },
    banner: {
      height: 290,
      justifyContent: "space-between",
      marginHorizontal: -space.xl,
      paddingHorizontal: space.xl,
      paddingBottom: overlap + space.lg,
    },
    membership: {
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      gap: space.sm,
    },
    savings: { marginTop: -overlap },
    savingsCard: { gap: space.xs, padding: space.lg },
    section: { gap: space.md },
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    history: { paddingVertical: 0 },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.md,
      paddingVertical: space.md,
    },
    rowBorder: { borderTopWidth: 1, borderTopColor: colors.border },
    rowText: { flex: 1 },
  });
