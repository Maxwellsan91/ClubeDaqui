import { useSyncExternalStore } from "react";
import * as SecureStore from "expo-secure-store";

// Kept on the phone, like the website keeps them in the browser, so they also
// work without an account.
const key = "clube-daqui-favorites";

function read(): ReadonlySet<string> {
  try {
    const stored: unknown = JSON.parse(SecureStore.getItem(key) ?? "[]");
    return new Set(
      Array.isArray(stored)
        ? stored.filter((item) => typeof item === "string")
        : [],
    );
  } catch {
    return new Set();
  }
}

let favorites = read();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useFavorites() {
  return useSyncExternalStore(subscribe, () => favorites);
}

export function toggleFavorite(slug: string) {
  const next = new Set(favorites);
  if (!next.delete(slug)) next.add(slug);
  favorites = next;
  listeners.forEach((listener) => listener());
  SecureStore.setItemAsync(key, JSON.stringify([...next])).catch(
    () => undefined,
  );
}
