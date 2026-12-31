import { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import { supabase } from "../lib/supabase";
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

// Asks every few seconds whether the partner confirmed the code. Goes on for a
// moment after the end, for a code confirmed in its last seconds.
function useRedeemed(id: string, expired: boolean, onRedeemed: () => void) {
  const latest = useRef(onRedeemed);
  useEffect(() => {
    latest.current = onRedeemed;
  }, [onRedeemed]);
  useEffect(() => {
    let active = true;
    let checksLeft = expired ? 4 : Infinity;
    const check = () => {
      checksLeft -= 1;
      if (checksLeft <= 0) clearInterval(timer);
      void supabase
        .from("redemptions")
        .select("status")
        .eq("id", id)
        .maybeSingle<{ status: string }>()
        .then(({ data }) => {
          if (!active || data?.status !== "redeemed") return;
          active = false;
          clearInterval(timer);
          latest.current();
        });
    };
    const timer = setInterval(check, 3000);
    check();
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [id, expired]);
}

type Props = {
  id: string;
  value: string;
  expiresAt?: string;
  renewing: boolean;
  onRenew: () => void;
  onRedeemed: () => void;
};

export function RedemptionCode({
  id,
  value,
  expiresAt,
  renewing,
  onRenew,
  onRedeemed,
}: Props) {
  const seconds = useSecondsLeft(expiresAt);
  useRedeemed(id, seconds === 0, onRedeemed);
  if (seconds === 0)
    return (
      <View style={styles.expired}>
        <View accessibilityLiveRegion="polite">
          <Text variant="label" color="onInverse" style={styles.center}>
            O código expirou
          </Text>
          <Text variant="small" color="onInverseMuted" style={styles.center}>
            O parceiro não o confirmou a tempo.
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
