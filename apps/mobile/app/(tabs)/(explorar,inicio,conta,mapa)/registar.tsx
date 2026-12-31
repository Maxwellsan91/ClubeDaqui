import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import {
  Button,
  Logo,
  Screen,
  Text,
  TextField,
  goBack,
} from "../../../components/ui";
import { supabase } from "../../../lib/supabase";
import { space } from "../../../lib/theme";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit() {
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: name.trim() } },
    });
    setLoading(false);
    if (error) {
      Alert.alert("Não foi possível criar a conta", error.message);
      return;
    }
    Alert.alert(
      "Confirme o seu email",
      "Enviámos um link de confirmação para o seu email.",
      [{ text: "Continuar", onPress: () => goBack("/login") }],
    );
  }
  return (
    <Screen centered contentContainerStyle={styles.content}>
      <Logo />
      <View style={styles.header}>
        <Text variant="title">Criar conta</Text>
        <Text color="textMuted">
          Junte-se ao Clube e descubra benefícios locais.
        </Text>
      </View>
      <TextField
        label="Nome completo"
        autoComplete="name"
        value={name}
        onChangeText={setName}
      />
      <TextField
        label="Email"
        autoCapitalize="none"
        autoComplete="email"
        autoCorrect={false}
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextField
        label="Palavra-passe (mínimo 8 caracteres)"
        autoComplete="new-password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Button
        title="Criar conta"
        loading={loading}
        disabled={!name || !email || password.length < 8}
        onPress={() => void submit()}
      />
      <Button
        title="Já tenho conta"
        variant="plain"
        onPress={() => goBack("/login")}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.lg },
  header: { gap: space.sm, marginTop: space.lg, marginBottom: space.sm },
});
