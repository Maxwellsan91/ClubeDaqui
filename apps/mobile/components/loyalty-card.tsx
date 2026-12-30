import { StyleSheet, View } from "react-native";
import { space, useStyles, type Theme } from "../lib/theme";
import { Card, Icon, Text } from "./ui";

export type LoyaltyProgram = {
  programName: string;
  description?: string | null;
  // Unknown without a session.
  currentStamps: number | null;
  rewards: { rewardId?: string; title: string; requiredStamps: number }[];
  availableRewards?: { rewardId: string }[];
};

export function LoyaltyCard({ program }: { program: LoyaltyProgram }) {
  const styles = useStyles(createStyles);
  const stamps = program.currentStamps ?? 0;
  const total = Math.max(
    0,
    ...program.rewards.map((item) => item.requiredStamps),
  );
  const available = new Set(
    program.availableRewards?.map((item) => item.rewardId),
  );
  return (
    <Card style={styles.card}>
      <View>
        <Text variant="label" color="accent">
          Selos Daqui
        </Text>
        <Text variant="heading">{program.programName}</Text>
        {program.description && (
          <Text variant="small" color="textMuted">
            {program.description}
          </Text>
        )}
      </View>
      <View
        accessible
        accessibilityLabel={`${stamps} de ${total} selos`}
        style={styles.stamps}
      >
        {Array.from({ length: total }, (_, index) => (
          <Icon
            key={index}
            name={index < stamps ? "stamp" : "stampEmpty"}
            color={index < stamps ? "action" : "textMuted"}
            size={30}
          />
        ))}
      </View>
      {program.rewards.map((reward) => (
        <View key={reward.requiredStamps} style={styles.reward}>
          <Text variant="label" color="accent" style={styles.count}>
            {reward.requiredStamps} selos
          </Text>
          <View style={styles.grow}>
            <Text variant="small">{reward.title}</Text>
            {reward.rewardId && available.has(reward.rewardId) && (
              <Text variant="label" color="accent">
                Recompensa disponível
              </Text>
            )}
          </View>
        </View>
      ))}
    </Card>
  );
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { gap: space.md, padding: space.xl },
    stamps: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
    reward: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.md,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTop: space.md,
    },
    count: { minWidth: 60 },
    grow: { flex: 1 },
  });
