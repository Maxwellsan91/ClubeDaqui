import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { SignIn } from "../../../components/sign-in";
import {
  BackButton,
  Button,
  LoadingScreen,
  Screen,
  Text,
  TextField,
  goBack,
} from "../../../components/ui";
import { useAuth } from "../../../lib/auth";
import { supabase } from "../../../lib/supabase";
import { space } from "../../../lib/theme";

const account = "/(tabs)/(conta)/conta";
const minLength = 8;

export default function PasswordScreen() {
  const { session, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!session?.user.email) return <SignIn />;
  return <PasswordForm email={session.user.email} />;
}

function errorMessage(code?: string) {
  switch (code) {
    case "invalid_credentials":
      return "A palavra-passe atual não está correta.";
    case "same_password":
      return "A nova palavra-passe tem de ser diferente da atual.";
    case "weak_password":
      return "Escolha uma palavra-passe mais forte.";
    case "over_request_rate_limit":
      return "Fez várias tentativas seguidas. Aguarde um pouco e tente novamente.";
    default:
      return "Verifique a ligação e tente novamente.";
  }
}

function PasswordForm({ email }: { email: string }) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    // Changing the password only needs an open session, so check the current one
    // first. Otherwise anyone holding the unlocked phone could change it.
    let { error } = await supabase.auth.signInWithPassword({
      email,
      password: current,
    });
    if (!error)
      ({ error } = await supabase.auth.updateUser({ password: next }));
    setSaving(false);
    if (error) {
      Alert.alert("Não foi possível alterar", errorMessage(error.code));
      return;
    }
    Alert.alert(
      "Palavra-passe alterada",
      "Use a nova palavra-passe da próxima vez que entrar.",
      [{ text: "Continuar", onPress: () => goBack(account) }],
    );
  }

  return (
    <Screen contentContainerStyle={styles.content}>
      <View>
        <BackButton fallback={account} />
        <Text variant="title">Alterar palavra-passe</Text>
      </View>
      <TextField
        label="Palavra-passe atual"
        autoComplete="current-password"
        onChangeText={setCurrent}
        secureTextEntry
        value={current}
      />
      <TextField
        label={`Nova palavra-passe (mínimo ${minLength} caracteres)`}
        autoComplete="new-password"
        onChangeText={setNext}
        secureTextEntry
        value={next}
      />
      <Button
        title="Alterar palavra-passe"
        disabled={!current || next.length < minLength}
        loading={saving}
        onPress={() => void save()}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({ content: { gap: space.xl } });
