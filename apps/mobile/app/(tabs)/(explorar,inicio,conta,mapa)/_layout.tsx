import { Stack } from "expo-router";
import { useTheme } from "../../../lib/theme";

// Each tab has its own stack with these shared screens, so the menu stays
// visible and "back" returns to the tab the person came from.
export const unstable_settings = {
  initialRouteName: "explorar/index",
  inicio: { initialRouteName: "inicio" },
  conta: { initialRouteName: "conta" },
  mapa: { initialRouteName: "mapa" },
};

export default function TabStack() {
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    />
  );
}
