import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { shortDate } from "../lib/format";
import { space } from "../lib/theme";
import { Button, Card, Text } from "./ui";

type Props = {
  redemption: {
    id: string;
    businessName: string;
    benefitTitle: string;
    redeemedAt: string;
  };
};

export function RecordSavings({ redemption }: Props) {
  return (
    <Card style={styles.card}>
      <View>
        <Text variant="subheading">{redemption.businessName}</Text>
        <Text variant="small" color="textMuted">
          {redemption.benefitTitle} · {shortDate(redemption.redeemedAt)}
        </Text>
      </View>
      <Button
        title="Registar poupança"
        onPress={() => router.push(`/utilizacao/${redemption.id}`)}
      />
    </Card>
  );
}

const styles = StyleSheet.create({ card: { gap: space.lg } });
