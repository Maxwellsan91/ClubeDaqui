import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import {
  Button,
  Card,
  Screen,
  Text,
  TextField,
  goBack,
} from "../../../components/ui";
import { apiFetch } from "../../../lib/api";
import { space, type } from "../../../lib/theme";

type Preview = {
  redemption_id: string;
  member_name?: string;
  benefit_title: string;
  expires_at: string;
};
export default function PartnerValidationScreen() {
  const [code, setCode] = useState("");
  const [preview, setPreview] = useState<Preview>();
  const [loading, setLoading] = useState(false);
  async function request(path: "preview" | "confirm") {
    setLoading(true);
    try {
      const result = await apiFetch<{ data?: Preview }>(
        `/api/partner/redemptions/${path}`,
        { method: "POST", body: JSON.stringify({ manual_code: code }) },
      );
      if (!result.data) throw new Error("Código inválido");
      if (path === "preview") setPreview(result.data);
      else {
        Alert.alert("Benefício confirmado", "O resgate foi registado.");
        setCode("");
        setPreview(undefined);
      }
    } catch (error) {
      Alert.alert(
        "Não foi possível validar",
        error instanceof Error ? error.message : "Tente novamente.",
      );
    } finally {
      setLoading(false);
    }
  }
  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text variant="title">Validar benefício</Text>
        <Text color="textMuted">
          Introduza o código de 6 dígitos apresentado pelo membro.
        </Text>
      </View>
      <TextField
        label="Código do membro"
        value={code}
        onChangeText={(v) => {
          setCode(v.replace(/\D/g, "").slice(0, 6));
          setPreview(undefined);
        }}
        keyboardType="number-pad"
        placeholder="000000"
        style={styles.code}
      />
      <Button
        title="Verificar código"
        variant={preview ? "secondary" : "primary"}
        loading={loading && !preview}
        disabled={loading || code.length !== 6}
        onPress={() => void request("preview")}
      />
      {preview && (
        <Card tone="inverse" style={styles.preview}>
          <Text variant="label" color="onInverseAccent">
            Código válido
          </Text>
          <Text variant="heading" color="onInverse">
            {preview.benefit_title}
          </Text>
          <Text color="onInverseMuted">
            {preview.member_name ?? "Membro do Clube"}
          </Text>
          <Button
            title="Confirmar utilização"
            loading={loading}
            onPress={() => void request("confirm")}
          />
        </Card>
      )}
      <Button
        title="Voltar"
        variant="plain"
        onPress={() => goBack("/(tabs)/(conta)/conta")}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.lg },
  header: { gap: space.sm, marginBottom: space.sm },
  code: {
    textAlign: "center",
    fontFamily: type.figureSmall.fontFamily,
    fontSize: type.figureSmall.fontSize,
    letterSpacing: 8,
  },
  preview: { gap: space.md },
});
