import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import {
  benefitStatus,
  commonHours,
  type Schedule,
} from "../lib/benefit-schedule";
import { radius, space, touch, useStyles, type Theme } from "../lib/theme";
import { useNow } from "../lib/use-now";
import { Icon, Text, type IconName } from "./ui";

export type BenefitDetail = {
  id: string;
  title: string;
  description?: string | null;
  rules?: string[];
  schedule?: Schedule;
  reservationRequired?: boolean;
  cycleLimit?: number;
};

const days = ["S", "T", "Q", "Q", "S", "S", "D"];
const dayNames = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

function Fact({ icon, children }: { icon: IconName; children: string }) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.row}>
      <Icon name={icon} color="textMuted" size={18} />
      <Text variant="small" style={styles.grow}>
        {children}
      </Text>
    </View>
  );
}

export function BenefitTicket({ benefit }: { benefit: BenefitDetail }) {
  const styles = useStyles(createStyles);
  const [showRules, setShowRules] = useState(false);
  const now = useNow();

  const { rules = [], schedule = [], cycleLimit } = benefit;
  const status = benefitStatus(schedule, now);
  const hours = commonHours(schedule);
  const validDays = new Set(schedule.map((item) => item.day));

  return (
    <View style={styles.ticket}>
      <View style={styles.offer}>
        <View style={styles.row}>
          <Icon name="offer" color="onInverseAccent" size={14} />
          <Text variant="label" color="onInverseAccent">
            Benefício do Clube
          </Text>
        </View>
        <Text variant="title" color="onInverse" style={styles.offerTitle}>
          {benefit.title}
        </Text>
        {benefit.description && benefit.description !== benefit.title && (
          <Text variant="small" color="onInverseMuted">
            {benefit.description}
          </Text>
        )}
        {status && (
          <View style={styles.status}>
            <Icon
              name={status.open ? "check" : "clock"}
              color={status.open ? "onInverseAccent" : "onInverseMuted"}
              size={16}
            />
            <Text variant="label" color="onInverse" style={styles.grow}>
              {status.text}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.tear}>
        <View style={[styles.notch, styles.notchLeft]} />
        <View style={styles.dashesClip}>
          <View style={styles.dashes} />
        </View>
        <View style={[styles.notch, styles.notchRight]} />
      </View>

      <View style={styles.details}>
        {validDays.size > 0 && (
          <View
            accessible
            accessibilityLabel={`Válido: ${dayNames
              .filter((_, day) => validDays.has(day))
              .join(", ")}`}
            style={styles.week}
          >
            {days.map((letter, day) => {
              const valid = validDays.has(day);
              return (
                <View
                  key={day}
                  style={[styles.day, valid ? styles.dayOn : styles.dayOff]}
                >
                  <Text
                    variant="label"
                    color={valid ? "onAction" : "textMuted"}
                  >
                    {letter}
                  </Text>
                </View>
              );
            })}
          </View>
        )}
        {hours && <Fact icon="clock">{`Das ${hours}`}</Fact>}
        {benefit.reservationRequired && (
          <Fact icon="calendar">Reserva obrigatória</Fact>
        )}
        {cycleLimit !== undefined && (
          <Fact icon="repeat">
            {cycleLimit === 1
              ? "1 utilização por adesão"
              : `${cycleLimit} utilizações por adesão`}
          </Fact>
        )}
        {rules.length > 0 && (
          <View style={styles.rules}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: showRules }}
              onPress={() => setShowRules((value) => !value)}
              style={styles.rulesToggle}
            >
              <Text variant="label" style={styles.grow}>
                Condições de utilização
              </Text>
              <Icon
                name={showRules ? "up" : "down"}
                color="textMuted"
                size={14}
              />
            </Pressable>
            {showRules &&
              rules.map((rule) => (
                <View key={rule} style={styles.rule}>
                  <Text variant="small" color="textMuted">
                    •
                  </Text>
                  <Text variant="small" color="textMuted" style={styles.grow}>
                    {rule}
                  </Text>
                </View>
              ))}
          </View>
        )}
      </View>
    </View>
  );
}

const notch = 24;

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    ticket: {
      overflow: "hidden",
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
    },
    offer: {
      gap: space.sm,
      padding: space.xl,
      backgroundColor: colors.inverse,
    },
    offerTitle: { fontSize: 32, lineHeight: 35 },
    row: { flexDirection: "row", alignItems: "center", gap: space.sm },
    grow: { flex: 1 },
    status: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.sm,
      marginTop: space.sm,
    },
    tear: { height: notch, justifyContent: "center" },
    // iOS only dashes a border that goes all the way round, so show one edge.
    dashesClip: { overflow: "hidden", height: 1, marginHorizontal: notch },
    dashes: {
      height: 10,
      borderWidth: 1,
      borderStyle: "dashed",
      borderColor: colors.textMuted,
    },
    notch: {
      position: "absolute",
      width: notch,
      height: notch,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: notch / 2,
      backgroundColor: colors.background,
    },
    notchLeft: { left: -notch / 2 },
    notchRight: { right: -notch / 2 },
    details: {
      gap: space.md,
      paddingHorizontal: space.xl,
      paddingBottom: space.md,
    },
    week: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginVertical: space.xs,
    },
    day: {
      width: 34,
      height: 34,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
    },
    dayOn: { backgroundColor: colors.action },
    dayOff: { backgroundColor: colors.surfaceMuted },
    rules: { gap: space.sm },
    rulesToggle: {
      minHeight: touch,
      flexDirection: "row",
      alignItems: "center",
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    rule: { flexDirection: "row", gap: space.sm },
  });
