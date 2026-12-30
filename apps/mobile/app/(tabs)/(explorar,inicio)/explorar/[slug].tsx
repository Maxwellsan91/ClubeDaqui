import { useEffect, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { Alert, Image, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  BenefitTicket,
  type BenefitDetail,
} from "../../../../components/benefit-ticket";
import { FavoriteButton } from "../../../../components/favorite-button";
import { HowToUse } from "../../../../components/how-to-use";
import {
  LoyaltyCard,
  type LoyaltyProgram,
} from "../../../../components/loyalty-card";
import {
  QuickActions,
  type QuickAction,
} from "../../../../components/quick-actions";
import { PartnerSkeleton } from "../../../../components/skeletons";
import {
  BackButton,
  Button,
  Card,
  Icon,
  LightStatusBar,
  Message,
  Screen,
  Text,
  categoryIcon,
  goBack,
} from "../../../../components/ui";
import { ApiError, apiFetch } from "../../../../lib/api";
import { useAuth } from "../../../../lib/auth";
import { shortDate } from "../../../../lib/format";
import { placeImage } from "../../../../lib/place-image";
import { space, useTheme } from "../../../../lib/theme";

const explore = "/(tabs)/(explorar)/explorar";

type Detail = {
  id: string;
  name: string;
  category?: string;
  city?: string;
  address?: string;
  description?: string;
  latitude?: number;
  longitude?: number;
  businessLocationId?: string;
  phone?: string | null;
  website?: string | null;
  instagram?: string | null;
  imageUrl?: string | null;
  priceRange?: string | null;
};
type Reviews = {
  data: {
    id: string;
    rating: number;
    comment: string | null;
    publishedAt: string;
    reviewerName: string;
  }[];
  avgRating: number | null;
  totalCount: number;
};
type RedemptionCode = { value: string; expiresAt?: string };

const redemptionErrors: Record<string, string> = {
  "Active membership required":
    "Precisa de uma adesão ativa ao Clube para usar este benefício.",
  "Benefit not available": "Este benefício já não está disponível.",
  "Benefit outside its validity period":
    "Este benefício está fora do período de validade.",
  "Benefit not available today": "Este benefício não está disponível hoje.",
  "Benefit not available at this time":
    "Este benefício não está disponível a esta hora.",
  "Benefit usage limit reached for this membership cycle":
    "Já atingiu o limite de utilizações deste benefício.",
};

export default function BusinessDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  // A new screen for each partner, so a code never shows on another one.
  return <Partner key={slug} slug={slug} />;
}

function Partner({ slug }: { slug: string }) {
  const [detail, setDetail] = useState<Detail>();
  const [benefit, setBenefit] = useState<BenefitDetail>();
  const [reviews, setReviews] = useState<Reviews>();
  const [loyalty, setLoyalty] = useState<LoyaltyProgram>();
  const { session } = useAuth();
  const memberId = session?.user.id;
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [code, setCode] = useState<RedemptionCode>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [redeeming, setRedeeming] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!slug) return;
    apiFetch<{ data?: Detail }>(`/api/businesses/${encodeURIComponent(slug)}`)
      .then(async (payload) => {
        if (!payload.data) return;
        setDetail(payload.data);
        const [benefits, published, program] = await Promise.all([
          apiFetch<{ data?: BenefitDetail[] }>(
            `/api/businesses/${payload.data.id}/benefits`,
          ),
          // The page is still useful without the reviews.
          apiFetch<Reviews>(
            `/api/businesses/${encodeURIComponent(slug)}/reviews`,
          ).catch(() => undefined),
          apiFetch<{ data?: LoyaltyProgram | null }>(
            // Only the member version knows how many stamps they have.
            memberId
              ? `/api/me/loyalty/${payload.data.id}`
              : `/api/businesses/${payload.data.id}/loyalty`,
          ).catch(() => undefined),
        ]);
        setBenefit(benefits.data?.[0]);
        setReviews(published);
        setLoyalty(program?.data ?? undefined);
      })
      .catch((error: unknown) => {
        if (!(error instanceof ApiError && error.status === 404)) {
          setFailed(true);
        }
      })
      .finally(() => setLoading(false));
  }, [slug, attempt, memberId]);
  if (loading) return <PartnerSkeleton />;
  if (failed)
    return (
      <Screen centered>
        <Message
          title="Sem ligação"
          body="Não foi possível carregar este parceiro."
          action={{
            title: "Tentar novamente",
            onPress: () => {
              setFailed(false);
              setLoading(true);
              setAttempt((value) => value + 1);
            },
          }}
        />
      </Screen>
    );
  if (!detail)
    return (
      <Screen centered>
        <Message
          title="Parceiro não encontrado"
          body="Pode já não fazer parte do Clube."
          action={{ title: "Voltar", onPress: () => goBack(explore) }}
        />
      </Screen>
    );
  const mapsUrl =
    detail.latitude && detail.longitude
      ? `https://www.google.com/maps/dir/?api=1&destination=${detail.latitude},${detail.longitude}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${detail.name}, ${detail.address ?? detail.city ?? ""}`)}`;
  const phone = detail.phone?.replace(/[^\d+]/g, "");
  const actions: QuickAction[] = [
    { title: "Direções", icon: "directions", url: mapsUrl },
  ];
  if (phone)
    actions.push({ title: "Ligar", icon: "phone", url: `tel:${phone}` });
  if (detail.instagram)
    actions.push({
      title: "Instagram",
      icon: "photos",
      url: `https://www.instagram.com/${encodeURIComponent(detail.instagram.replace(/^@/, ""))}`,
    });
  if (detail.website && /^https?:/.test(detail.website))
    actions.push({ title: "Site", icon: "website", url: detail.website });
  const locationId = detail.businessLocationId;
  async function redeem() {
    if (!benefit || !locationId) return;
    if (!session) {
      router.push("/login");
      return;
    }
    setRedeeming(true);
    try {
      const result = await apiFetch<{
        data?: { manual_code?: string; expires_at?: string };
      }>("/api/me/redemptions/attempt", {
        method: "POST",
        body: JSON.stringify({
          benefit_id: benefit.id,
          business_location_id: locationId,
        }),
      });
      if (!result.data?.manual_code) throw new Error("Missing code");
      setCode({
        value: result.data.manual_code,
        expiresAt: result.data.expires_at,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      Alert.alert(
        "Não foi possível usar o benefício",
        error instanceof ApiError && error.status === 401
          ? "A sua sessão expirou. Entre novamente."
          : (redemptionErrors[message] ??
              "Verifique a ligação e tente novamente."),
      );
    } finally {
      setRedeeming(false);
    }
  }
  return (
    <View style={[styles.page, { backgroundColor: colors.background }]}>
      <LightStatusBar />
      <Screen contentContainerStyle={styles.content}>
        <View
          style={[
            styles.banner,
            {
              paddingTop: insets.top + space.sm,
              backgroundColor: colors.inverse,
            },
          ]}
        >
          <View style={styles.watermark}>
            <Icon
              name={categoryIcon(detail.category)}
              color="inverseTrack"
              size={150}
            />
          </View>
          <Image
            source={{ uri: placeImage({ ...detail, slug }, 1200) }}
            accessibilityLabel={
              detail.imageUrl
                ? `Fotografia de ${detail.name}`
                : "Imagem ilustrativa"
            }
            style={StyleSheet.absoluteFill}
          />
          <View style={[StyleSheet.absoluteFill, styles.shade]} />
          <View style={styles.toolbar}>
            <BackButton fallback={explore} onPhoto />
            <FavoriteButton slug={slug} name={detail.name} onPhoto />
          </View>
          <View>
            <Text variant="title" color="onInverse">
              {detail.name}
            </Text>
            <Text variant="small" color="onInverseMuted">
              {[detail.address || detail.city, detail.priceRange]
                .filter(Boolean)
                .join(" · ")}
            </Text>
            {!detail.imageUrl && (
              <Text variant="small" color="onInverseMuted">
                Imagem ilustrativa
              </Text>
            )}
          </View>
        </View>
        <Text>
          {detail.description ?? "Descubra este parceiro do Clube Daqui."}
        </Text>
        <QuickActions actions={actions} />
        {benefit && <BenefitTicket benefit={benefit} />}
        {benefit && (
          <HowToUse
            reservationRequired={benefit.reservationRequired}
            phone={phone}
          />
        )}
        {loyalty && <LoyaltyCard program={loyalty} />}
        {reviews && reviews.avgRating !== null && (
          <View style={styles.reviews}>
            <Text variant="heading">Avaliações dos membros</Text>
            <View style={styles.label}>
              <Icon name="star" color="action" />
              <Text variant="subheading">
                {reviews.avgRating.toFixed(1).replace(".", ",")}
              </Text>
              <Text variant="small" color="textMuted">
                {reviews.totalCount}{" "}
                {reviews.totalCount === 1 ? "avaliação" : "avaliações"}
              </Text>
            </View>
            {reviews.data.slice(0, 5).map((review) => (
              <Card key={review.id}>
                <View style={styles.label}>
                  <Icon name="star" color="action" size={14} />
                  <Text variant="label">
                    {String(review.rating).replace(".", ",")} ·{" "}
                    {review.reviewerName}
                  </Text>
                </View>
                {review.comment && <Text>{review.comment}</Text>}
                <Text variant="small" color="textMuted">
                  {shortDate(review.publishedAt)}
                </Text>
              </Card>
            ))}
          </View>
        )}
      </Screen>
      {benefit && (
        // Always in reach, and the code stays visible while showing it.
        <View
          style={[
            styles.footer,
            {
              paddingBottom: space.md,
              backgroundColor: code ? colors.inverse : colors.surface,
              borderTopColor: colors.border,
            },
          ]}
        >
          {code ? (
            <View accessibilityLiveRegion="polite" style={styles.code}>
              <Text variant="label" color="onInverseAccent">
                Mostre este código ao parceiro
              </Text>
              <Text
                variant="figure"
                color="onInverse"
                accessibilityLabel={`Código ${code.value.split("").join(" ")}`}
                style={styles.codeValue}
              >
                {code.value}
              </Text>
              {code.expiresAt && (
                <Text variant="small" color="onInverseMuted">
                  Válido até às{" "}
                  {new Date(code.expiresAt).toLocaleTimeString("pt-PT", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Text>
              )}
            </View>
          ) : (
            <Button
              title={session ? "Usar benefício" : "Entrar para usar benefício"}
              loading={redeeming}
              disabled={!locationId}
              onPress={() => void redeem()}
            />
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: { gap: space.xl, paddingTop: 0 },
  banner: {
    minHeight: 280,
    justifyContent: "space-between",
    gap: space.xxl,
    overflow: "hidden",
    marginHorizontal: -space.xl,
    paddingHorizontal: space.xl,
    paddingBottom: space.xl,
  },
  shade: {
    experimental_backgroundImage:
      "linear-gradient(180deg, rgba(18,27,21,0.6) 0%, rgba(18,27,21,0.3) 35%, rgba(18,27,21,0.78) 65%, rgba(18,27,21,0.92) 100%)",
  },
  toolbar: { flexDirection: "row", justifyContent: "space-between" },
  watermark: { position: "absolute", right: -space.lg, bottom: -space.lg },
  label: { flexDirection: "row", alignItems: "center", gap: space.xs },
  reviews: { gap: space.md },
  footer: {
    borderTopWidth: 1,
    paddingHorizontal: space.xl,
    paddingTop: space.md,
  },
  code: { alignItems: "center" },
  codeValue: { letterSpacing: 6 },
});
