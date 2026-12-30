import { useCallback, useEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { SignIn } from "../../../components/sign-in";
import { FormSkeleton } from "../../../components/skeletons";
import {
  BackButton,
  Button,
  LoadingScreen,
  Message,
  Screen,
  Text,
  TextField,
  goBack,
} from "../../../components/ui";
import { apiFetch } from "../../../lib/api";
import { useAuth } from "../../../lib/auth";
import { space } from "../../../lib/theme";

const account = "/(tabs)/(conta)/conta";

type Profile = {
  fullName: string | null;
  phone: string | null;
  nif: string | null;
  email: string | null;
};

export default function PersonalDetailsScreen() {
  const { session, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!session) return <SignIn />;
  return <PersonalDetails />;
}

function PersonalDetails() {
  const [profile, setProfile] = useState<Profile>();
  const [failed, setFailed] = useState(false);
  const load = useCallback(async () => {
    try {
      const { data } = await apiFetch<{ data: Profile }>("/api/me/profile");
      setProfile(data);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);
  return (
    <Screen contentContainerStyle={styles.content}>
      <View>
        <BackButton fallback={account} />
        <Text variant="title">Dados pessoais</Text>
      </View>
      {profile ? (
        <ProfileForm profile={profile} />
      ) : !failed ? (
        <FormSkeleton />
      ) : (
        <Message
          title="Sem ligação"
          body="Não foi possível carregar os seus dados."
          action={{ title: "Tentar novamente", onPress: () => void load() }}
        />
      )}
    </Screen>
  );
}

function ProfileForm({ profile }: { profile: Profile }) {
  const [fullName, setFullName] = useState(profile.fullName ?? "");
  const [phone, setPhone] = useState(profile.phone ?? "");
  const [saving, setSaving] = useState(false);
  const changed =
    fullName.trim() !== (profile.fullName ?? "") ||
    phone.trim() !== (profile.phone ?? "");

  async function save() {
    setSaving(true);
    try {
      await apiFetch("/api/me/profile", {
        method: "PATCH",
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
        }),
      });
      goBack(account);
    } catch {
      Alert.alert(
        "Não foi possível guardar",
        "Verifique a ligação e tente novamente.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <TextField
        label="Nome"
        autoComplete="name"
        maxLength={200}
        onChangeText={setFullName}
        textContentType="name"
        value={fullName}
      />
      <TextField
        label="Telefone"
        autoComplete="tel"
        keyboardType="phone-pad"
        maxLength={40}
        onChangeText={setPhone}
        textContentType="telephoneNumber"
        value={phone}
      />
      <View>
        <Text variant="label">Email</Text>
        <Text color="textMuted">{profile.email ?? "Por preencher"}</Text>
      </View>
      <View>
        <Text variant="label">NIF</Text>
        <Text color="textMuted">{profile.nif ?? "Por preencher"}</Text>
      </View>
      <Button
        title="Guardar"
        disabled={!changed || !fullName.trim()}
        loading={saving}
        onPress={() => void save()}
      />
    </>
  );
}

const styles = StyleSheet.create({ content: { gap: space.xl } });
