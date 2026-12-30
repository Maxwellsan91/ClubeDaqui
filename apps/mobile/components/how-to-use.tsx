import { Alert, Linking, StyleSheet, View } from "react-native";
import { radius, space, useStyles, type Theme } from "../lib/theme";
import { Button, Text } from "./ui";

type Props = { reservationRequired?: boolean; phone?: string };

export function HowToUse({ reservationRequired, phone }: Props) {
  const styles = useStyles(createStyles);
  const steps = [
    ...(reservationRequired
      ? ["Reserve com antecedência e diga que é membro do Clube."]
      : []),
    "No parceiro, toque em Usar benefício para receber um código.",
    "Mostre o código ao parceiro. É válido durante 5 minutos.",
    "Depois da visita, registe no Início quanto poupou.",
  ];
  return (
    <View style={styles.section}>
      <Text variant="heading">Como usar</Text>
      {steps.map((step, index) => (
        <View key={step} style={styles.step}>
          <View style={styles.number}>
            <Text variant="label" color="accent">
              {index + 1}
            </Text>
          </View>
          <Text style={styles.grow}>{step}</Text>
        </View>
      ))}
      {reservationRequired && phone && (
        <Button
          title="Ligar para reservar"
          variant="secondary"
          onPress={() => {
            Linking.openURL(`tel:${phone}`).catch(() =>
              Alert.alert("Telefone", phone),
            );
          }}
        />
      )}
    </View>
  );
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    section: { gap: space.md },
    step: { flexDirection: "row", alignItems: "center", gap: space.md },
    number: {
      width: 32,
      height: 32,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
      backgroundColor: colors.surfaceMuted,
    },
    grow: { flex: 1 },
  });
