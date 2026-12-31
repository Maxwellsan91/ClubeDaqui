import { useRef, useState } from "react";
import { PanResponder, StyleSheet, View } from "react-native";
import { radius, touch, useStyles, type Theme } from "../../lib/theme";

const thumb = 28;

type Props = {
  label: string;
  // What the value means, such as "Até 5 km".
  valueText: string;
  max: number;
  value: number;
  onChange: (value: number) => void;
};

// Whole numbers from 0 to max.
export function Slider({ label, valueText, max, value, onChange }: Props) {
  const styles = useStyles(createStyles);
  const [width, setWidth] = useState(0);
  const track = Math.max(width - thumb, 1);
  // The gesture outlives a render, so it reads the latest values from here.
  const latest = useRef({ track, max, value, onChange });
  latest.current = { track, max, value, onChange };

  const [responder] = useState(() => {
    let start = 0;
    const moveTo = (x: number) => {
      const { track, max, value, onChange } = latest.current;
      const next = Math.round(Math.min(Math.max(x / track, 0), 1) * max);
      if (next !== value) onChange(next);
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: ({ nativeEvent }) => {
        start = nativeEvent.locationX - thumb / 2;
        moveTo(start);
      },
      onPanResponderMove: (_event, { dx }) => moveTo(start + dx),
    });
  });

  const position = (value / max) * track;
  return (
    <View
      {...responder.panHandlers}
      accessible
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      accessibilityLabel={label}
      accessibilityRole="adjustable"
      accessibilityValue={{ min: 0, max, now: value, text: valueText }}
      onAccessibilityAction={({ nativeEvent }) => {
        const step = nativeEvent.actionName === "increment" ? 1 : -1;
        onChange(Math.min(Math.max(value + step, 0), max));
      }}
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
      style={styles.slider}
    >
      <View pointerEvents="none" style={styles.track}>
        <View style={[styles.fill, { width: position + thumb / 2 }]} />
      </View>
      <View pointerEvents="none" style={[styles.thumb, { left: position }]} />
    </View>
  );
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    slider: { height: touch, justifyContent: "center" },
    track: {
      height: 6,
      overflow: "hidden",
      borderRadius: radius.full,
      backgroundColor: colors.border,
    },
    fill: { height: "100%", backgroundColor: colors.action },
    thumb: {
      position: "absolute",
      width: thumb,
      height: thumb,
      borderWidth: 3,
      borderColor: colors.surface,
      borderRadius: radius.full,
      backgroundColor: colors.action,
      boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
    },
  });
