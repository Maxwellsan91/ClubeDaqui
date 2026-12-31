import { useCallback, useState } from "react";
import {
  Link,
  useFocusEffect,
  useLocalSearchParams,
  useSegments,
} from "expo-router";
import { Pressable, RefreshControl, StyleSheet, View } from "react-native";
import { RecordSavings } from "../../../components/record-savings";
import { ReviewVisit } from "../../../components/review-visit";
import { SavingsFigure } from "../../../components/savings-figure";
import { SignIn } from "../../../components/sign-in";
import { SavingsSkeleton } from "../../../components/skeletons";
import {
  BackButton,
  Button,
  Card,
  Icon,
  LoadingScreen,
  Message,
  PlaceImage,
  ProgressBar,
  Screen,
  Text,
  categoryIcon,
} from "../../../components/ui";
import { apiFetch } from "../../../lib/api";
import { useAuth } from "../../../lib/auth";
import { euros, shortDate } from "../../../lib/format";
import {
  groupByMonth,
  totalSaved,
  type Redemption,
} from "../../../lib/savings";
import type { Place } from "../../../lib/place-image";
import { useGrow } from "../../../lib/use-grow";
import { space, useStyles, useTheme, type Theme } from "../../../lib/theme";

type Data = {
  redemptions: Redemption[];
  // The history does not say which category a partner is in, so look it up.
  places: Map<string, Place>;
};
const categories = ["Comer", "Dormir", "Lazer"];

export default function SavingsScreen() {
  const { session, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!session) return <SignIn />;
  return <Savings />;
}

function Savings() {
  // The visit to record, when the person comes from its notification.
  const { registar } = useLocalSearchParams<{ registar?: string }>();
  const inAccount = useSegments().some((segment) => segment === "(conta)");
  const fallback = inAccount
    ? "/(tabs)/(conta)/conta"
    : "/(tabs)/(inicio)/inicio";
  const { colors } = useTheme();
  const styles = useStyles(createStyles);
  const [data, setData] = useState<Data>();
  const [failed, setFailed] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [reviewing, setReviewing] = useState<string>();

  const load = useCallback(async () => {
    try {
      const [redemptions, businesses] = await Promise.all([
        apiFetch<{ data: Redemption[] }>("/api/me/redemptions"),
        apiFetch<{ data?: Place[] }>("/api/businesses"),
      ]);
      setData({
        redemptions: redemptions.data,
        places: new Map(businesses.data?.map((item) => [item.slug, item])),
      });
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setRefreshing(false);
    }
  }, []);
  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  if (!data && !failed) return <SavingsSkeleton fallback={fallback} />;
  if (!data)
    return (
      <Screen>
        <BackButton fallback={fallback} />
        <Message
          title="Sem ligação"
          body="Não foi possível carregar as suas poupanças."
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

  const { redemptions } = data;
  const saved = totalSaved(redemptions);
  const pending = redemptions.filter((item) => !item.financial);
  const visits = redemptions.length;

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
          }}
        />
      }
    >
      <View>
        <BackButton fallback={fallback} />
        <Text variant="title">Poupanças</Text>
        {failed && (
          <Text variant="small" color="accent">
            Não foi possível atualizar. Puxe para baixo para tentar novamente.
          </Text>
        )}
      </View>

      <Card tone="inverse">
        <Text variant="label" color="onInverseAccent">
          Total poupado
        </Text>
        <SavingsFigure saved={saved} />
        <Text variant="small" color="onInverseMuted">
          {visits === 1
            ? "1 visita com benefício"
            : `${visits} visitas com benefício`}
        </Text>
      </Card>

      {saved > 0 && (
        <View style={styles.section}>
          <Text variant="heading">Por categoria</Text>
          <CategoryBars
            saved={saved}
            values={categories.map((category) => ({
              category,
              value: totalSaved(
                redemptions.filter(
                  (item) =>
                    data.places.get(item.businessSlug)?.category === category,
                ),
              ),
            }))}
          />
        </View>
      )}

      {pending.length > 0 && (
        <View style={styles.section}>
          <Text variant="heading">Quanto poupou?</Text>
          {pending.map((item) => (
            <RecordSavings
              startOpen={item.id === registar}
              key={item.id}
              redemption={item}
              onSaved={() => void load()}
            />
          ))}
        </View>
      )}

      {visits === 0 && (
        <Message
          title="Ainda sem visitas"
          body="Use um benefício num parceiro e a poupança aparece aqui."
        />
      )}
      {groupByMonth(redemptions).map(([month, items]) => (
        <View key={month} style={styles.section}>
          <Text variant="heading">{month}</Text>
          <Card style={styles.history}>
            {items.map((item, index) => (
              <View key={item.id} style={index > 0 && styles.divided}>
                <Link
                  href={{
                    pathname: inAccount ? "/visita/[slug]" : "/explorar/[slug]",
                    params: { slug: item.businessSlug },
                  }}
                  asChild
                >
                  <Pressable style={styles.row}>
                    <PlaceImage
                      place={
                        data.places.get(item.businessSlug) ?? {
                          slug: item.businessSlug,
                        }
                      }
                      style={styles.thumbnail}
                    />
                    <View style={styles.grow}>
                      <Text variant="subheading">{item.businessName}</Text>
                      <Text variant="small" color="textMuted">
                        {shortDate(item.redeemedAt)}
                      </Text>
                    </View>
                    <Text
                      variant={item.financial ? "subheading" : "small"}
                      color={item.financial ? "text" : "textMuted"}
                    >
                      {item.financial
                        ? euros(item.financial.discountAmount)
                        : "Por registar"}
                    </Text>
                  </Pressable>
                </Link>
                {item.hasReview ? (
                  <View style={styles.reviewed}>
                    <Icon name="star" color="action" size={14} />
                    <Text variant="small" color="textMuted">
                      Visita avaliada
                    </Text>
                  </View>
                ) : reviewing === item.id ? (
                  <ReviewVisit
                    redemptionId={item.id}
                    onSaved={() => {
                      setReviewing(undefined);
                      void load();
                    }}
                  />
                ) : (
                  <View style={styles.reviewAction}>
                    <Button
                      title="Avaliar visita"
                      variant="secondary"
                      onPress={() => setReviewing(item.id)}
                    />
                  </View>
                )}
              </View>
            ))}
          </Card>
        </View>
      ))}
      {redemptions.some(
        (item) => !data.places.get(item.businessSlug)?.imageUrl,
      ) && (
        <Text variant="small" color="textMuted">
          Imagens ilustrativas.
        </Text>
      )}
    </Screen>
  );
}

type CategoryBarsProps = {
  saved: number;
  values: { category: string; value: number }[];
};

function CategoryBars({ saved, values }: CategoryBarsProps) {
  const styles = useStyles(createStyles);
  const grow = useGrow();
  return values.map(({ category, value }) => (
    <View key={category} style={styles.category}>
      <View style={styles.categoryLabel}>
        <Icon name={categoryIcon(category)} color="textMuted" />
        <Text variant="label" style={styles.grow}>
          {category}
        </Text>
        <Text variant="label">{euros(value)}</Text>
      </View>
      <ProgressBar
        label={`${category}, parte do total poupado`}
        value={value / saved}
        grow={grow}
      />
    </View>
  ));
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    content: { gap: space.xl },
    section: { gap: space.md },
    grow: { flex: 1 },
    category: { gap: space.sm },
    categoryLabel: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.sm,
    },
    history: { paddingVertical: 0 },
    divided: { borderTopWidth: 1, borderTopColor: colors.border },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.md,
      paddingVertical: space.md,
    },
    thumbnail: { width: 48, height: 48 },
    reviewed: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.xs,
      paddingBottom: space.md,
    },
    reviewAction: { paddingBottom: space.lg },
  });
