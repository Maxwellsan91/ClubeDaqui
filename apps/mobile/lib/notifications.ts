import { useSyncExternalStore } from "react";
import * as SecureStore from "expo-secure-store";
import { apiFetch } from "./api";
import { euros } from "./format";
import type { Redemption } from "./savings";
import { supabase } from "./supabase";

type Announcement = {
  id: string;
  title: string;
  body: string;
  publishedAt: string;
  business: { slug: string; name: string } | null;
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  date: string;
  action?:
    { label: string; partner: string } | { label: string; visit: string };
};

type State = {
  // Newest first. Undefined until the first answer.
  items?: Notification[];
  failed: boolean;
  // Date of the newest one already seen on this phone.
  seenAt: string;
};

const key = "clube-daqui-announcements-seen";
// Older visits stay in the savings history.
const visitDays = 30;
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

// The list has visits of one person, so the next one must not see it.
supabase.auth.onAuthStateChange((event) => {
  if (event === "SIGNED_OUT") update({ items: undefined, failed: false });
});

async function userId() {
  const { data } = await supabase.auth.getSession();
  return data.session?.user.id;
}

function fromAnnouncement(item: Announcement): Notification {
  return {
    id: item.id,
    title: item.title,
    body: item.body,
    date: item.publishedAt,
    action: item.business
      ? { label: `Ver ${item.business.name}`, partner: item.business.slug }
      : undefined,
  };
}

function fromVisit(visit: Redemption): Notification {
  return {
    id: visit.id,
    title: "Benefício utilizado",
    body: visit.financial
      ? `${visit.businessName}: ${visit.benefitTitle}. Poupou ${euros(visit.financial.discountAmount)}.`
      : `${visit.businessName}: ${visit.benefitTitle}. Registe quanto poupou.`,
    date: visit.redeemedAt,
    action: !visit.financial
      ? { label: "Registar poupança", visit: visit.id }
      : !visit.hasReview
        ? { label: "Avaliar visita", visit: visit.id }
        : undefined,
  };
}

export function useNotifications() {
  return useSyncExternalStore(subscribe, () => state);
}

export function isNew(item: Notification, seenAt: string) {
  return !seenAt || Date.parse(item.date) > Date.parse(seenAt);
}

export async function refreshNotifications() {
  const user = await userId();
  if (!user) return;
  try {
    const [news, visits] = await Promise.all([
      apiFetch<{ data: Announcement[] }>("/api/announcements"),
      apiFetch<{ data: Redemption[] }>("/api/me/redemptions"),
    ]);
    if ((await userId()) !== user) return;
    const oldest = Date.now() - visitDays * 86_400_000;
    const items = [
      ...news.data.map(fromAnnouncement),
      ...visits.data
        .filter((visit) => Date.parse(visit.redeemedAt) > oldest)
        .map(fromVisit),
    ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
    update({ items, failed: false });
  } catch {
    if ((await userId()) === user) update({ failed: true });
  }
}

export function markNotificationsSeen() {
  const newest = state.items?.[0];
  if (!newest || !isNew(newest, state.seenAt)) return;
  update({ seenAt: newest.date });
  SecureStore.setItemAsync(key, newest.date).catch(() => undefined);
}
