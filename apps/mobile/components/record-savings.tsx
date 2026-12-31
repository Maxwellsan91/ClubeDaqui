import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { ApiError, apiFetch } from "../lib/api";
import { parseAmount, shortDate } from "../lib/format";
import { space } from "../lib/theme";
import { Button, Card, Text, TextField } from "./ui";

type Props = {
  redemption: {
    id: string;
    businessName: string;
    benefitTitle: string;
    redeemedAt: string;
  };
  onSaved: () => void;
  startOpen?: boolean;
};

export function RecordSavings({
  redemption,
  onSaved,
  startOpen = false,
}: Props) {
  const [open, setOpen] = useState(startOpen);
  const [total, setTotal] = useState("");
  const [discount, setDiscount] = useState("");
  const [saving, setSaving] = useState(false);

  async function save() {
    const totalAmount = parseAmount(total);
    const discountAmount = parseAmount(discount);
    if (totalAmount === undefined || discountAmount === undefined) {
      Alert.alert("Valores inválidos", "Escreva os dois valores, como 24,50.");
      return;
    }
    if (discountAmount > totalAmount) {
      Alert.alert(
        "Valores inválidos",
        "O desconto não pode ser superior ao total da conta.",
      );
      return;
    }
    setSaving(true);
    try {
      await apiFetch(`/api/me/redemptions/${redemption.id}/financials`, {
        method: "POST",
        body: JSON.stringify({
          total_bill_amount: totalAmount,
          discount_amount: discountAmount,
        }),
      });
      onSaved();
    } catch (error) {
      // 409 means it was already recorded elsewhere, so just refresh.
      if (error instanceof ApiError && error.status === 409) onSaved();
      else
        Alert.alert(
          "Não foi possível guardar",
          "Verifique a ligação e tente novamente.",
        );
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card style={styles.card}>
      <View>
        <Text variant="subheading">{redemption.businessName}</Text>
        <Text variant="small" color="textMuted">
          {redemption.benefitTitle} · {shortDate(redemption.redeemedAt)}
        </Text>
      </View>
      {open ? (
        <>
          <TextField
            label="Total da conta (€)"
            keyboardType="decimal-pad"
            onChangeText={setTotal}
            value={total}
          />
          <TextField
            label="Valor do desconto (€)"
            keyboardType="decimal-pad"
            onChangeText={setDiscount}
            value={discount}
          />
          <Button
            title="Guardar poupança"
            loading={saving}
            onPress={() => void save()}
          />
        </>
      ) : (
        <Button title="Registar poupança" onPress={() => setOpen(true)} />
      )}
    </Card>
  );
}

const styles = StyleSheet.create({ card: { gap: space.lg } });
