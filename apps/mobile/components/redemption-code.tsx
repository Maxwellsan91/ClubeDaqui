import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { space } from "../lib/theme";
import { Button, Text } from "./ui";

// Reads the clock on every tick, so it stays right after the app was closed.
function useSecondsLeft(expiresAt?: string) {
  const read = () =>
    expiresAt
      ? Math.max(0, Math.ceil((Date.parse(expiresAt) - Date.now()) / 1000))
      : undefined;
  const [seconds, setSeconds] = useState(read);
  const running = seconds === undefined || seconds > 0;
  useEffect(() => {
    if (!expiresAt || !running) return;
    const timer = setInterval(() => setSeconds(read()), 500);
    return () => clearInterval(timer);
  }, [expiresAt, running]);
  return seconds;
}

type Props = {
  value: string;
  expiresAt?: string;
  renewing: boolean;
  onRenew: () => void;
};

export function RedemptionCode({ value, expiresAt, renewing, onRenew }: Props) {
  const seconds = useSecondsLeft(expiresAt);
  if (seconds === 0)
    return (
      <View style={styles.expired}>
        <View accessibilityLiveRegion="polite">
          <Text variant="label" color="onInverse" style={styles.center}>
            O código expirou
          </Text>
          <Text variant="small" color="onInverseMuted" style={styles.center}>
            Se o parceiro já o validou, não precisa de outro.
          </Text>
        </View>
        <Button
          title="Gerar novo código"
          loading={renewing}
          onPress={onRenew}
        />
      </View>
    );
  return (
    <View style={styles.code}>
      <Text variant="label" color="onInverseAccent">
        Mostre este código ao parceiro
      </Text>
      <View accessibilityLiveRegion="polite">
        <Text
          variant="figure"
          color="onInverse"
          accessibilityLabel={`Código ${value.split("").join(" ")}`}
          style={styles.value}
        >
          {value}
        </Text>
      </View>
      {seconds !== undefined && (
        <Text variant="label" color="onInverseMuted" style={styles.time}>
          Expira em {Math.floor(seconds / 60)}:
          {String(seconds % 60).padStart(2, "0")}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  code: { alignItems: "center" },
  value: { letterSpacing: 6 },
  // Digits of the same width, so the text does not shake every second.
  time: { fontVariant: ["tabular-nums"] },
  expired: { gap: space.md },
  center: { textAlign: "center" },
});
