"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Business = { id: string; name: string };
type Announcement = {
  id: string;
  title: string;
  body: string;
  isActive: boolean;
  publishedAt: string;
  business: Business | null;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const emptyForm = { title: "", body: "", businessId: "" };
const field =
  "w-full rounded-xl border border-olive-900/15 px-3.5 py-2.5 text-sm text-olive-900 outline-none focus:border-olive-700 focus:ring-2 focus:ring-olive-700/10";
const label = "mb-1.5 block text-xs font-semibold text-olive-900";

async function request<T>(path: string, init: RequestInit = {}) {
  const { data } = await createClient().auth.getSession();
  const response = await fetch(`${apiUrl}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${data.session?.access_token ?? ""}`,
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) throw new Error(`API ${response.status}`);
  return ((await response.json()) as { data: T }).data;
}

export default function AdminAnnouncements() {
  const [items, setItems] = useState<Announcement[]>();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    request<Announcement[]>("/api/admin/announcements")
      .then(setItems)
      .catch(() => setError("Não foi possível carregar as novidades."));
    request<Business[]>("/api/businesses")
      .then(setBusinesses)
      .catch(() => undefined);
  }, []);

  async function run(action: () => Promise<unknown>) {
    setBusy(true);
    setError(undefined);
    try {
      await action();
      setItems(await request<Announcement[]>("/api/admin/announcements"));
      return true;
    } catch {
      setError("Não foi possível guardar. Tente novamente.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setForm(emptyForm);
    setEditing(undefined);
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const saved = await run(() =>
      request(
        editing
          ? `/api/admin/announcements/${editing}`
          : "/api/admin/announcements",
        {
          method: editing ? "PATCH" : "POST",
          body: JSON.stringify({
            title: form.title,
            body: form.body,
            businessId: form.businessId || null,
          }),
        },
      ),
    );
    if (saved) reset();
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-olive-900">Novidades</h1>
      <p className="mt-1 mb-6 text-sm text-olive-600">
        Aparecem no sino da app, a todos os membros.
      </p>

      <form
        onSubmit={(event) => void save(event)}
        className="mb-6 space-y-4 rounded-2xl bg-white p-6 shadow-sm"
      >
        <h2 className="text-lg font-bold text-olive-900">
          {editing ? "Editar novidade" : "Nova novidade"}
        </h2>
        <div>
          <label htmlFor="title" className={label}>
            Título *
          </label>
          <input
            id="title"
            required
            maxLength={80}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="body" className={label}>
            Mensagem *
          </label>
          <textarea
            id="body"
            required
            rows={4}
            maxLength={600}
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="business" className={label}>
            Abrir parceiro
          </label>
          <select
            id="business"
            value={form.businessId}
            onChange={(e) => setForm({ ...form, businessId: e.target.value })}
            className={field}
          >
            <option value="">Nenhum</option>
            {businesses.map((business) => (
              <option key={business.id} value={business.id}>
                {business.name}
              </option>
            ))}
          </select>
        </div>
        {error && (
          <p role="alert" className="text-wine-700 text-sm">
            {error}
          </p>
        )}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={busy}
            className="rounded-xl bg-olive-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-olive-900/90 disabled:opacity-60"
          >
            {editing ? "Guardar" : "Publicar"}
          </button>
          {editing && (
            <button
              type="button"
              onClick={reset}
              className="rounded-xl border border-olive-900/15 px-5 py-2.5 text-sm font-medium text-olive-700"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {items?.length === 0 && (
          <p className="py-10 text-center text-sm text-olive-600">
            Ainda não publicou novidades.
          </p>
        )}
        {items?.map((item) => (
          <article key={item.id} className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-xs text-olive-600">
              {new Date(item.publishedAt).toLocaleString("pt-PT", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
              {item.business && ` · ${item.business.name}`}
              {!item.isActive && " · Retirada da app"}
            </p>
            <h3 className="mt-1 font-semibold text-olive-900">{item.title}</h3>
            <p className="mt-1 text-sm whitespace-pre-line text-olive-700">
              {item.body}
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditing(item.id);
                  setForm({
                    title: item.title,
                    body: item.body,
                    businessId: item.business?.id ?? "",
                  });
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="rounded-lg border border-olive-900/15 px-3 py-1.5 text-xs font-semibold text-olive-700"
              >
                Editar
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  void run(() =>
                    request(`/api/admin/announcements/${item.id}`, {
                      method: "PATCH",
                      body: JSON.stringify({ isActive: !item.isActive }),
                    }),
                  )
                }
                className="rounded-lg border border-olive-900/15 px-3 py-1.5 text-xs font-semibold text-olive-700"
              >
                {item.isActive ? "Retirar da app" : "Voltar a mostrar"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
