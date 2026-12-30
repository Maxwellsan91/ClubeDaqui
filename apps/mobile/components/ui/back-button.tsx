import { router, type Href } from "expo-router";
import { Pressable, StyleSheet } from "react-native";
import { radius, touch } from "../../lib/theme";
import { Icon } from "./icon";

// The fallback is for screens opened from a link, with nothing to go back to.
export function goBack(fallback: Href) {
  if (router.canGoBack()) router.back();
  else router.replace(fallback);
}

type Props = { fallback: Href; onPhoto?: boolean };

export function BackButton({ fallback, onPhoto = false }: Props) {
  return (
    <Pressable
      accessibilityLabel="Voltar"
      accessibilityRole="button"
      onPress={() => goBack(fallback)}
      style={[styles.button, onPhoto && styles.onPhoto]}
    >
      <Icon name="back" color={onPhoto ? "onInverse" : "text"} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: touch,
    height: touch,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  onPhoto: {
    alignItems: "center",
    borderRadius: radius.full,
    backgroundColor: "rgba(18,27,21,0.6)",
  },
});
