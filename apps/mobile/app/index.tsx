import { Redirect, router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Button,
  LightStatusBar,
  LoadingScreen,
  Logo,
  PhotoBanner,
  Text,
} from "../components/ui";
import { useAuth } from "../lib/auth";
import { space } from "../lib/theme";

export default function WelcomeScreen() {
  const { session, loading } = useAuth();
  const insets = useSafeAreaInsets();
  if (loading) return <LoadingScreen />;
  if (session)
    return (
      <>
        <LoadingScreen />
        <Redirect href="/(tabs)/(inicio)/inicio" />
      </>
    );
  return (
    <PhotoBanner
      style={[
        styles.screen,
        {
          paddingTop: insets.top + space.lg,
          paddingBottom: insets.bottom + space.lg,
        },
      ]}
    >
      <LightStatusBar />
      <Logo onPhoto />
      <View style={styles.content}>
        <Text variant="display" color="onInverse">
          O melhor daqui, mais perto de si.
        </Text>
        <Text color="onInverseMuted">
          Restaurantes, alojamentos e experiências do Ribatejo, com benefícios
          para membros.
        </Text>
        <View style={styles.actions}>
          <Button
            title="Explorar parceiros"
            onPress={() => router.push("/(tabs)/(explorar)/explorar")}
          />
          <Button
            title="Entrar"
            variant="onPhoto"
            onPress={() => router.push("/(tabs)/(conta)/conta")}
          />
        </View>
      </View>
    </PhotoBanner>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: space.xl,
  },
  content: { gap: space.lg },
  actions: { gap: space.md, marginTop: space.sm },
});
