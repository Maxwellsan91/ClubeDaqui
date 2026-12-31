import { useCallback } from "react";
import { useFocusEffect } from "expo-router";
import { AppState } from "react-native";

// Runs on every visit to the screen, and when the person comes back to the app
// with it open. Pass a function that keeps its identity between renders.
export function useRefresh(refresh: () => void) {
  useFocusEffect(
    useCallback(() => {
      refresh();
      const listener = AppState.addEventListener("change", (status) => {
        if (status === "active") refresh();
      });
      return () => listener.remove();
    }, [refresh]),
  );
}
