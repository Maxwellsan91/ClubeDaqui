import { useState } from "react";
import { Link } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import type { Place } from "../lib/place-image";
import { space } from "../lib/theme";
import { FavoriteButton } from "./favorite-button";
import { Chip, PlaceImage, Text } from "./ui";

export type Benefit = {
  id: string;
  title: string;
  businesses: { name: string; slug: string } | null;
};
type Props = { benefits: Benefit[]; places: Map<string, Place> };

const all = "Todos";
const columns = 3;
const limit = 6;

// "50% de desconto no 2.º prato de igual ou menor valor" does not fit a small
// card. The partner page shows the full offer and its terms.
function shorten(title: string) {
  return title
    .replace(" de desconto", "")
    .replace(" de igual ou menor valor", "");
}

export function BenefitGrid({ benefits, places }: Props) {
  const { width } = useWindowDimensions();
  const [category, setCategory] = useState(all);
  const cardWidth = Math.floor(
    (width - 2 * space.xl - (columns - 1) * space.md) / columns,
  );
  const items = benefits.flatMap(({ id, title, businesses }) =>
    businesses
      ? [
          {
            id,
            title,
            name: businesses.name,
            place: places.get(businesses.slug) ?? { slug: businesses.slug },
          },
        ]
      : [],
  );
  const categories = ["Comer", "Dormir", "Lazer"].filter((name) =>
    items.some((item) => item.place.category === name),
  );
  const visible = items
    .filter((item) => category === all || item.place.category === category)
    .slice(0, limit);

  return (
    <>
      {categories.length > 1 && (
        <ScrollView
          contentContainerStyle={styles.chips}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.bleed}
        >
          {[all, ...categories].map((name) => (
            <Chip
              key={name}
              title={name}
              selected={name === category}
              onPress={() => setCategory(name)}
            />
          ))}
        </ScrollView>
      )}
      <View style={styles.grid}>
        {visible.map((item) => (
          <View key={item.id}>
            <Link
              href={{
                pathname: "/explorar/[slug]",
                params: { slug: item.place.slug },
              }}
              asChild
            >
              <Pressable>
                {({ pressed }) => (
                  <View
                    style={[{ width: cardWidth }, pressed && styles.pressed]}
                  >
                    <PlaceImage place={item.place} style={styles.image} />
                    <Text variant="label" numberOfLines={2}>
                      {item.name}
                    </Text>
                    <Text variant="small" color="textMuted" numberOfLines={2}>
                      {shorten(item.title)}
                    </Text>
                  </View>
                )}
              </Pressable>
            </Link>
            <View style={styles.favorite}>
              <FavoriteButton slug={item.place.slug} name={item.name} onPhoto />
            </View>
          </View>
        ))}
      </View>
      {visible.some((item) => !item.place.imageUrl) && (
        <Text variant="small" color="textMuted">
          Imagens ilustrativas.
        </Text>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  bleed: { marginHorizontal: -space.xl },
  chips: { gap: space.sm, paddingHorizontal: space.xl },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: space.md,
    rowGap: space.lg,
  },
  image: { height: 84, marginBottom: space.sm },
  favorite: { position: "absolute", top: 0, right: 0 },
  pressed: { opacity: 0.75 },
});
