import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "expo-router";
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FavoriteButton } from "../../../../components/favorite-button";
import { PlacesSkeleton } from "../../../../components/skeletons";
import {
  Chip,
  Icon,
  Message,
  PlaceImage,
  Text,
  TextField,
} from "../../../../components/ui";
import { apiFetch } from "../../../../lib/api";
import { benefitStatus, type Schedule } from "../../../../lib/benefit-schedule";
import { useFavorites } from "../../../../lib/favorites";
import { useNow } from "../../../../lib/use-now";
import { space, useStyles, useTheme } from "../../../../lib/theme";
import type { Theme } from "../../../../lib/theme";

type Place = {
  slug: string;
  name: string;
  category?: string;
  kind: string;
  city: string;
  imageUrl?: string | null;
  priceRange?: string | null;
};
type Offer = {
  business_id: string;
  businesses: { slug: string } | null;
};
const kinds = ["Comer", "Dormir", "Lazer"];

// The list of benefits has no opening hours, so ask for each partner's.
async function loadOffers() {
  const { data = [] } = await apiFetch<{ data?: Offer[] }>("/api/benefits");
  const partners = new Map(
    data.flatMap(({ business_id, businesses }) =>
      businesses ? [[businesses.slug, business_id] as const] : [],
    ),
  );
  return new Map(
    await Promise.all(
      [...partners].map(async ([slug, id]) => {
        const benefits = await apiFetch<{ data?: { schedule?: Schedule }[] }>(
          `/api/businesses/${id}/benefits`,
        ).catch(() => undefined);
        return [slug, benefits?.data?.[0]?.schedule ?? []] as const;
      }),
    ),
  );
}

// Ignore case and accents so "agua" also finds "Água".
function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function ExploreTab() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [offers, setOffers] = useState<Map<string, Schedule>>(new Map());
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>();
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyOffers, setOnlyOffers] = useState(false);
  const favorites = useFavorites();
  const now = useNow();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useStyles(createStyles);

  const load = useCallback(async () => {
    try {
      const [payload, benefits] = await Promise.all([
        apiFetch<{ data?: Place[] }>("/api/businesses"),
        // The list is still useful without the benefit labels.
        loadOffers().catch(() => null),
      ]);
      setPlaces(payload.data ?? []);
      if (benefits) setOffers(benefits);
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  const visible = useMemo(() => {
    const term = normalize(query.trim());
    return places.filter(
      (place) =>
        (!category || place.category === category) &&
        (!onlyFavorites || favorites.has(place.slug)) &&
        (!onlyOffers || offers.has(place.slug)) &&
        (!onlyOpen || benefitStatus(offers.get(place.slug) ?? [], now)?.open) &&
        (!term ||
          normalize(`${place.name} ${place.city} ${place.kind}`).includes(
            term,
          )),
    );
  }, [
    places,
    offers,
    favorites,
    now,
    query,
    category,
    onlyFavorites,
    onlyOffers,
    onlyOpen,
  ]);

  const filtered = !!category || onlyFavorites || onlyOffers || onlyOpen;
  const empty =
    onlyFavorites && favorites.size === 0
      ? {
          title: "Ainda sem favoritos",
          body: "Toque no coração de um parceiro para o guardar aqui.",
        }
      : onlyOpen
        ? {
            title: "Nada disponível agora",
            body: "Retire este filtro para ver quando pode usar cada benefício.",
          }
        : {
            title: "Nenhum lugar encontrado",
            body: "Experimente outra pesquisa ou categoria.",
          };
  const status =
    failed && places.length > 0
      ? "Não foi possível atualizar a lista."
      : `${visible.length} ${visible.length === 1 ? "lugar" : "lugares"}${visible.some((place) => !place.imageUrl) ? " · Imagens ilustrativas" : ""}`;

  return (
    <View style={[styles.screen, { paddingTop: insets.top + space.lg }]}>
      <View style={styles.header}>
        <Text variant="title">Lugares daqui</Text>
        <TextField
          label="Pesquisar parceiros"
          hideLabel
          autoCorrect={false}
          clearButtonMode="while-editing"
          onChangeText={setQuery}
          placeholder="Nome ou localidade"
          returnKeyType="search"
          value={query}
        />
      </View>
      <ScrollView
        contentContainerStyle={styles.filters}
        horizontal
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
        style={styles.filterBar}
      >
        <Chip
          title="Todos"
          selected={!filtered}
          onPress={() => {
            setCategory(undefined);
            setOnlyFavorites(false);
            setOnlyOffers(false);
            setOnlyOpen(false);
          }}
        />
        <Chip
          title="Favoritos"
          selected={onlyFavorites}
          onPress={() => setOnlyFavorites((value) => !value)}
        />
        {offers.size > 0 && (
          <>
            <Chip
              title="Disponível agora"
              selected={onlyOpen}
              onPress={() => setOnlyOpen((value) => !value)}
            />
            <Chip
              title="Com benefício"
              selected={onlyOffers}
              onPress={() => setOnlyOffers((value) => !value)}
            />
          </>
        )}
        {kinds.map((item) => (
          <Chip
            key={item}
            title={item}
            selected={item === category}
            onPress={() => setCategory(item === category ? undefined : item)}
          />
        ))}
      </ScrollView>
      {loading ? (
        <PlacesSkeleton />
      ) : (
        <FlatList
          data={visible}
          ItemSeparatorComponent={Separator}
          keyExtractor={(item) => item.slug}
          contentContainerStyle={styles.list}
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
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
          ListHeaderComponent={
            visible.length > 0 || (failed && places.length > 0) ? (
              <Text variant="small" color="textMuted" style={styles.count}>
                {status}
              </Text>
            ) : null
          }
          ListEmptyComponent={
            failed ? (
              <Message
                title="Sem ligação"
                body="Não foi possível carregar os parceiros."
                action={{
                  title: "Tentar novamente",
                  onPress: () => {
                    setLoading(true);
                    void load();
                  },
                }}
              />
            ) : (
              <View style={styles.empty}>
                <Message {...empty} />
              </View>
            )
          }
          renderItem={({ item }) => (
            <PlaceRow place={item} schedule={offers.get(item.slug)} now={now} />
          )}
        />
      )}
    </View>
  );
}

// "Hoje a partir das 12:00" fits on one line.
function shorten(text: string) {
  const short = text.replace("Disponível ", "");
  return short.charAt(0).toUpperCase() + short.slice(1);
}

type RowProps = { place: Place; schedule?: Schedule; now: Date };

function PlaceRow({ place, schedule, now }: RowProps) {
  const styles = useStyles(createStyles);
  const status = schedule && benefitStatus(schedule, now);
  const color = status && !status.open ? "textMuted" : "accent";
  return (
    <View style={styles.item}>
      <Link
        href={{ pathname: "/explorar/[slug]", params: { slug: place.slug } }}
        asChild
      >
        <Pressable style={styles.link}>
          {({ pressed }) => (
            <View style={[styles.row, pressed && styles.pressed]}>
              <PlaceImage place={place} style={styles.thumbnail} />
              <View style={styles.rowText}>
                <Text variant="subheading">{place.name}</Text>
                <Text variant="small" color="textMuted">
                  {[place.city, place.priceRange].filter(Boolean).join(" · ")}
                </Text>
                {schedule && (
                  <View style={styles.offer}>
                    <Icon name="offer" color={color} size={14} />
                    <Text variant="label" color={color} style={styles.rowText}>
                      {status ? shorten(status.text) : "Benefício do Clube"}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          )}
        </Pressable>
      </Link>
      <FavoriteButton slug={place.slug} name={place.name} />
    </View>
  );
}

function Separator() {
  return <View style={useStyles(createStyles).separator} />;
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    header: { gap: space.md, paddingHorizontal: space.xl },
    filterBar: { flexGrow: 0, flexShrink: 0, marginTop: space.md },
    filters: { gap: space.sm, paddingHorizontal: space.xl },
    list: { paddingTop: space.lg, paddingBottom: space.xl },
    empty: { paddingHorizontal: space.xl },
    count: { paddingHorizontal: space.xl, paddingBottom: space.sm },
    item: {
      flexDirection: "row",
      alignItems: "center",
      paddingRight: space.md,
    },
    link: { flex: 1 },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.lg,
      paddingLeft: space.xl,
      paddingVertical: space.md,
    },
    rowText: { flex: 1 },
    thumbnail: { width: 72, height: 72 },
    offer: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.xs,
      marginTop: space.xs,
    },
    separator: {
      height: 1,
      marginLeft: space.xl + 72 + space.lg,
      backgroundColor: colors.border,
    },
    pressed: { backgroundColor: colors.surfaceMuted },
  });
