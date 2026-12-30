import { useState } from "react";
import { router } from "expo-router";
import { Alert, StyleSheet, View } from "react-native";
import { supabase } from "../lib/supabase";
import { space } from "../lib/theme";
import { BackButton, Button, Logo, Screen, Text, TextField } from "./ui";

// Tabs that need an account show this in place of their content, which appears
// by itself once the session starts.
export function SignIn({ onDone }: { onDone?: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);
    if (error) {
      Alert.alert("Não foi possível entrar", error.message);
      return;
    }
    onDone?.();
  }

  return (
    <Screen centered contentContainerStyle={styles.content}>
      {onDone && <BackButton fallback="/(tabs)/(explorar)/explorar" />}
      <Logo />
      <View style={styles.header}>
        <Text variant="title">Entrar na sua conta</Text>
        <Text color="textMuted">Aceda aos seus benefícios e poupanças.</Text>
      </View>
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
        label="Palavra-passe"
        autoComplete="current-password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Button
        title="Entrar"
        loading={loading}
        disabled={!email || !password}
        onPress={() => void submit()}
      />
      <View>
        <Button
          title="Criar conta"
          variant="plain"
          onPress={() => router.push("/registar")}
        />
        <Button
          title="Explorar sem conta"
          variant="plain"
          onPress={() => router.navigate("/(tabs)/(explorar)/explorar")}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.lg },
  header: { gap: space.sm, marginTop: space.lg, marginBottom: space.sm },
});
