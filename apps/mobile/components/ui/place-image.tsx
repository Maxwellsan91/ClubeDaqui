import { useState } from "react";
import { Animated, StyleSheet, View, type ViewProps } from "react-native";
import { placeImage, type Place } from "../../lib/place-image";
import { radius, useTheme } from "../../lib/theme";
import { Icon, categoryIcon } from "./icon";
import { Skeleton } from "./skeleton";

type Props = ViewProps & { place: Place };

// Small, decorative picture that fades in. The icon shows if it cannot load.
export function PlaceImage({ place, style, ...props }: Props) {
  const { colors } = useTheme();
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  const [opacity] = useState(() => new Animated.Value(0));
  return (
    <View
      {...props}
      style={[styles.frame, { backgroundColor: colors.surfaceMuted }, style]}
    >
      {status === "failed" && (
        <Icon name={categoryIcon(place.category)} color="textMuted" size={24} />
      )}
      {status === "loading" && (
        <Skeleton height="100%" round={0} style={StyleSheet.absoluteFill} />
      )}
      <Animated.Image
        accessible={false}
        source={{ uri: placeImage(place, 400) }}
        onError={() => setStatus("failed")}
        onLoad={() =>
          Animated.timing(opacity, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
          }).start(() => setStatus("ready"))
        }
        style={[StyleSheet.absoluteFill, { opacity }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.sm,
  },
});
