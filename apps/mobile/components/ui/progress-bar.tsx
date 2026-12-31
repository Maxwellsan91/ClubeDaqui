import { StyleSheet, View } from "react-native";
import { radius, useTheme } from "../../lib/theme";

type Props = {
  label: string;
  // From 0 to 1.
  value: number;
  // How much of the value to draw, from 0 to 1, to animate the bar.
  grow?: number;
  onDark?: boolean;
};

export function ProgressBar({ label, value, grow = 1, onDark = false }: Props) {
  const { colors } = useTheme();
  const total = Math.min(Math.max(value, 0), 1);
  return (
    <View
      accessible
      accessibilityLabel={label}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(total * 100) }}
      style={[
        styles.track,
        { backgroundColor: onDark ? colors.inverseTrack : colors.surfaceMuted },
      ]}
    >
      <View
        style={[
          styles.fill,
          {
            width: `${total * grow * 100}%`,
            backgroundColor: onDark ? colors.onInverseAccent : colors.action,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { overflow: "hidden", height: 8, borderRadius: radius.full },
  fill: { height: 8, borderRadius: radius.full },
});
