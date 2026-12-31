import { View, StyleSheet } from "react-native";
import { euros, parseAmount } from "../lib/format";
import { space } from "../lib/theme";
import { Text, TextField } from "./ui";

export type Amounts = { total: string; paid: string };
export const noAmounts: Amounts = { total: "", paid: "" };

// People know what they paid, and the API stores the discount.
export function readAmounts({ total, paid }: Amounts) {
  const totalAmount = parseAmount(total);
  const paidAmount = parseAmount(paid);
  if (!totalAmount || paidAmount === undefined)
    return { error: "Escreva os dois valores, como 24,50." };
  if (paidAmount > totalAmount)
    return { error: "O valor pago não pode ser superior ao total da fatura." };
  return {
    total: totalAmount,
    discount: Math.round((totalAmount - paidAmount) * 100) / 100,
  };
}

type Props = { value: Amounts; onChange: (value: Amounts) => void };

export function SavingsFields({ value, onChange }: Props) {
  const { discount } = readAmounts(value);
  return (
    <View style={styles.fields}>
      <TextField
        label="Total da fatura, sem desconto (€)"
        keyboardType="decimal-pad"
        onChangeText={(total) => onChange({ ...value, total })}
        value={value.total}
      />
      <TextField
        label="Valor que pagou (€)"
        keyboardType="decimal-pad"
        onChangeText={(paid) => onChange({ ...value, paid })}
        value={value.paid}
      />
      {discount !== undefined && (
        <Text variant="label">Poupou {euros(discount)}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({ fields: { gap: space.lg } });
