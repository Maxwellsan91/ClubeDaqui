import { CormorantGaramond_700Bold } from "@expo-google-fonts/cormorant-garamond/700Bold";
import { DMSans_400Regular } from "@expo-google-fonts/dm-sans/400Regular";
import { DMSans_600SemiBold } from "@expo-google-fonts/dm-sans/600SemiBold";
import { DMSans_700Bold } from "@expo-google-fonts/dm-sans/700Bold";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Opening } from "../components/opening";
import { AuthProvider, useAuth } from "../lib/auth";
import { useTheme } from "../lib/theme";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    CormorantGaramond_700Bold,
    DMSans_400Regular,
    DMSans_600SemiBold,
    DMSans_700Bold,
  });
  // If the fonts fail to load, continue with the system font.
  if (!loaded && !error) return null;
  return (
    <AuthProvider>
      <StatusBar style="auto" />
      <RootStack />
      <Opening />
    </AuthProvider>
  );
}

function RootStack() {
  const { session } = useAuth();
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade",
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      {/* Members go straight from the opening screen to Início. A fade would
          show both screens on top of each other. */}
      <Stack.Screen
        name="(tabs)"
        options={{
          animation: session ? "none" : "fade",
          // Swiping back would leave the menu for the welcome screen, also when
          // dragging the distance slider.
          gestureEnabled: false,
        }}
      />
    </Stack>
  );
}
