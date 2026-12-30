import { useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";

// For screens with a dark top. Tabs stay mounted, so only apply it in focus.
export function LightStatusBar() {
  return useIsFocused() ? <StatusBar style="light" /> : null;
}
