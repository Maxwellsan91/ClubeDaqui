import { useEffect, useState } from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  StyleSheet,
  View,
  type DimensionValue,
  type ViewProps,
} from "react-native";
import { radius, useTheme } from "../../lib/theme";

// Every placeholder shares one loop, so the shine crosses them together.
const shine = new Animated.Value(0);
let loop: Animated.CompositeAnimation | undefined;
let mounted = 0;

function useShine() {
  useEffect(() => {
    mounted += 1;
    if (mounted === 1) {
      AccessibilityInfo.isReduceMotionEnabled()
        .catch(() => false)
        .then((reduced) => {
          if (reduced || mounted === 0 || loop) return;
          shine.setValue(0);
          loop = Animated.loop(
            Animated.timing(shine, {
              toValue: 1,
              duration: 1400,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
            }),
          );
          loop.start();
        });
    }
    return () => {
      mounted -= 1;
      if (mounted === 0) {
        loop?.stop();
        loop = undefined;
      }
    };
  }, []);
}

type Props = ViewProps & {
  width?: DimensionValue;
  height?: DimensionValue;
  round?: number;
  onDark?: boolean;
};

export function Skeleton({
  width = "100%",
  height = 16,
  round = radius.sm,
  onDark = false,
  style,
  ...props
}: Props) {
  useShine();
  const { colors } = useTheme();
  const [size, setSize] = useState(0);
  return (
    <View
      {...props}
      onLayout={(event) => setSize(event.nativeEvent.layout.width)}
      style={[
        styles.block,
        {
          width,
          height,
          borderRadius: round,
          backgroundColor: onDark ? colors.inverseTrack : colors.surfaceMuted,
        },
        style,
      ]}
    >
      {size > 0 && (
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            styles.shine,
            {
              transform: [
                {
                  translateX: shine.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-size, size],
                  }),
                },
              ],
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { overflow: "hidden" },
  // The brand gold, "action" in the theme.
  shine: {
    experimental_backgroundImage:
      "linear-gradient(90deg, rgba(181,139,74,0) 0%, rgba(181,139,74,0.35) 50%, rgba(181,139,74,0) 100%)",
  },
});
