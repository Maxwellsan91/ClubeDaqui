import { Tabs } from "expo-router";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import type { ColorValue } from "react-native";
import { LoadingScreen } from "../../components/ui";
import { useAuth } from "../../lib/auth";
import { fonts, useTheme } from "../../lib/theme";

function tabIcon(name: SymbolViewProps["name"]) {
  return function TabIcon({ color }: { color: ColorValue }) {
    return <SymbolView name={name} size={24} tintColor={color} />;
  };
}

const icons = {
  index: tabIcon({ ios: "house.fill", android: "home" }),
  explorar: tabIcon({ ios: "magnifyingglass", android: "search" }),
  mapa: tabIcon({ ios: "map.fill", android: "map" }),
  conta: tabIcon({ ios: "person.fill", android: "person" }),
};

export default function TabsLayout() {
  const { session, loading } = useAuth();
  const { colors } = useTheme();
  if (loading) return <LoadingScreen />;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontFamily: fonts.semibold },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
      }}
    >
      <Tabs.Screen
        name="(inicio)"
        options={{ title: "Início", tabBarIcon: icons.index }}
      />
      <Tabs.Screen
        name="(explorar)"
        options={{ title: "Explorar", tabBarIcon: icons.explorar }}
      />
      <Tabs.Screen
        name="(mapa)"
        options={{
          title: "Mapa",
          tabBarIcon: icons.mapa,
          href: session ? undefined : null,
        }}
      />
      <Tabs.Screen
        name="(conta)"
        options={{ title: "Conta", tabBarIcon: icons.conta }}
      />
    </Tabs>
  );
}
