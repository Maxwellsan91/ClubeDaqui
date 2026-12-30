import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { euros } from "../lib/format";
import { radius, space, useStyles, type Theme } from "../lib/theme";
import { Text } from "./ui";

type Props = {
  saved: number;
  // What the membership costs.
  price: number;
  // How much to draw, from 0 to 1, to animate the chart.
  grow: number;
};

const bubble = 68;
const gap = 4;
const arrow = 6;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

// Where two bubbles start, centered on their points but never overlapping.
function place(first: number, second: number, width: number) {
  const push = Math.max(0, bubble + gap - (second - first)) / 2;
  const left = clamp(
    first - bubble / 2 - push,
    0,
    Math.max(0, width - 2 * bubble - gap),
  );
  return [
    left,
    clamp(second - bubble / 2 + push, left + bubble + gap, width - bubble),
  ];
}

export function SavingsChart({ saved, price, grow }: Props) {
  const styles = useStyles(createStyles);
  const [width, setWidth] = useState(0);
  // Leaves room after the membership, so savings can go past it.
  const scale = Math.max(price * 1.5, saved * 1.25);
  const savedEnd = (saved / scale) * grow * width;
  const priceEnd = (price / scale) * grow * width;
  const ahead = saved > price;
  const [first, second] = place(
    Math.min(savedEnd, priceEnd),
    Math.max(savedEnd, priceEnd),
    width,
  );
  return (
    <View
      accessible
      accessibilityLabel={`Poupou ${euros(saved)}. A adesão custa ${euros(price)}.`}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      <View style={styles.markers}>
        {width > 0 && (
          <>
            <Marker
              left={ahead ? first : second}
              point={priceEnd}
              text={euros(grow < 1 ? Math.round(price * grow) : price)}
              tone="price"
            />
            <Marker
              left={ahead ? second : first}
              point={savedEnd}
              text={euros(grow < 1 ? Math.round(saved * grow) : saved)}
              tone="saved"
            />
          </>
        )}
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, styles.price, { width: priceEnd }]} />
        <View style={[styles.fill, styles.saved, { width: savedEnd }]} />
        {ahead && <View style={[styles.tick, { left: priceEnd - 1 }]} />}
      </View>
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.dot, styles.saved]} />
          <Text variant="small" color="onInverseMuted">
            A sua poupança
          </Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, styles.price]} />
          <Text variant="small" color="onInverseMuted">
            Valor da adesão
          </Text>
        </View>
      </View>
    </View>
  );
}

type MarkerProps = {
  left: number;
  point: number;
  text: string;
  tone: "saved" | "price";
};

function Marker({ left, point, text, tone }: MarkerProps) {
  const styles = useStyles(createStyles);
  return (
    <View style={[styles.marker, { left }]}>
      <View style={[styles.bubble, styles[tone]]}>
        <Text
          variant="label"
          color="onAction"
          adjustsFontSizeToFit
          numberOfLines={1}
          style={styles.value}
        >
          {text}
        </Text>
      </View>
      <View
        style={[
          styles.arrow,
          tone === "saved" ? styles.savedArrow : styles.priceArrow,
          {
            left: clamp(point - left - arrow, space.sm, bubble - space.sm - 12),
          },
        ]}
      />
    </View>
  );
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    markers: { height: 26 + arrow, marginBottom: space.xs },
    marker: { position: "absolute", width: bubble },
    bubble: {
      height: 26,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
      paddingHorizontal: space.xs,
    },
    value: { fontVariant: ["tabular-nums"] },
    arrow: {
      position: "absolute",
      top: 25,
      borderTopWidth: arrow,
      borderLeftWidth: arrow,
      borderRightWidth: arrow,
      borderLeftColor: "transparent",
      borderRightColor: "transparent",
    },
    savedArrow: { borderTopColor: colors.onInverseAccent },
    priceArrow: { borderTopColor: colors.onInverseMuted },
    saved: { backgroundColor: colors.onInverseAccent },
    price: { backgroundColor: colors.onInverseMuted },
    track: {
      overflow: "hidden",
      height: 10,
      borderRadius: radius.full,
      backgroundColor: colors.inverseTrack,
    },
    fill: {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: 0,
      borderRadius: radius.full,
    },
    tick: {
      position: "absolute",
      top: 0,
      bottom: 0,
      width: 2,
      backgroundColor: colors.inverse,
    },
    legend: {
      flexDirection: "row",
      flexWrap: "wrap",
      columnGap: space.lg,
      marginTop: space.md,
    },
    legendItem: { flexDirection: "row", alignItems: "center", gap: space.sm },
    dot: { width: 8, height: 8, borderRadius: radius.full },
  });
