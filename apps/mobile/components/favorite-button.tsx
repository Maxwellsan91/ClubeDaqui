import { Pressable, StyleSheet, View } from "react-native";
import { toggleFavorite, useFavorites } from "../lib/favorites";
import { radius, touch } from "../lib/theme";
import { Icon } from "./ui";

type Props = { slug: string; name: string; onPhoto?: boolean };

export function FavoriteButton({ slug, name, onPhoto = false }: Props) {
  const selected = useFavorites().has(slug);
  return (
    <Pressable
      accessibilityLabel={`Guardar ${name} nos favoritos`}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={() => toggleFavorite(slug)}
      style={styles.button}
    >
      <View style={onPhoto && styles.onPhoto}>
        <Icon
          name={selected ? "heart" : "heartEmpty"}
          color={
            onPhoto
              ? selected
                ? "onInverseAccent"
                : "onInverse"
              : selected
                ? "accent"
                : "textMuted"
          }
          size={onPhoto ? 18 : 22}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: touch,
    height: touch,
    alignItems: "center",
    justifyContent: "center",
  },
  onPhoto: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.full,
    backgroundColor: "rgba(18,27,21,0.6)",
  },
});
