import { useSyncExternalStore } from "react";
import * as SecureStore from "expo-secure-store";
import { ApiError, apiFetch } from "./api";

export type Announcement = {
  id: string;
  title: string;
  body: string;
  publishedAt: string;
  business: { slug: string; name: string } | null;
};

type State = {
  // Newest first. Undefined until the first answer.
  items?: Announcement[];
  failed: boolean;
  // Publication date of the newest one already seen on this phone.
  seenAt: string;
};

const key = "clube-daqui-announcements-seen";
const listeners = new Set<() => void>();
let state: State = { failed: false, seenAt: SecureStore.getItem(key) ?? "" };

function update(change: Partial<State>) {
  state = { ...state, ...change };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useAnnouncements() {
  return useSyncExternalStore(subscribe, () => state);
}

export function isNew(item: Announcement, seenAt: string) {
  return !seenAt || Date.parse(item.publishedAt) > Date.parse(seenAt);
}

export async function refreshAnnouncements() {
  try {
    const { data } = await apiFetch<{ data: Announcement[] }>(
      "/api/announcements",
    );
    update({ items: data, failed: false });
  } catch (error) {
    // An API that does not have this route yet has no news to show.
    if (error instanceof ApiError && error.status === 404)
      update({ items: [], failed: false });
    else update({ failed: true });
  }
}

export function markAnnouncementsSeen() {
  const newest = state.items?.[0];
  if (!newest || !isNew(newest, state.seenAt)) return;
  update({ seenAt: newest.publishedAt });
  SecureStore.setItemAsync(key, newest.publishedAt).catch(() => undefined);
}
