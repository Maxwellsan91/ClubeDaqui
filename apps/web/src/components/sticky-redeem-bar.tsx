"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { RecordSavingsForm } from "./record-savings-form";

const CODE_TTL = 5 * 60;

function CountdownTimer({
  seconds,
  onExpire,
}: {
  seconds: number;
  onExpire?: () => void;
}) {
  const [remaining, setRemaining] = useState(seconds);
  const fired = useRef(false);
  useEffect(() => {
    if (remaining <= 0) return;
    const id = setInterval(() => {
      setRemaining((s) => {
        if (s <= 1 && !fired.current) {
          fired.current = true;
          setTimeout(() => onExpire?.(), 0);
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [remaining, onExpire]);
  const m = Math.floor(remaining / 60);
  const s = remaining % 60;
  return (
    <span
      className={
        remaining <= 0 ? "text-wine-700/80 text-xs" : "text-xs text-olive-400"
      }
    >
      {remaining <= 0
        ? "Código expirado"
        : `Válido por ${m}:${String(s).padStart(2, "0")} min`}
    </span>
  );
}

type Phase = "idle" | "loading" | "code" | "confirmed" | "saved" | "error";

export function StickyRedeemBar({
  benefitId,
  businessLocationId,
  businessName,
  businessSlug,
  isAuthenticated = true,
  benefitUsed = false,
}: {
  benefitId?: string;
  businessLocationId?: string;
  businessName: string;
  businessSlug: string;
  isAuthenticated?: boolean;
  benefitUsed?: boolean;
}) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState<string>();
  const [redemptionId, setRedemptionId] = useState<string>();
  const [errorMessage, setErrorMessage] = useState<string>();

  const sheetRef = useRef<HTMLDivElement>(null);

  const [resolvedBenefitId, setResolvedBenefitId] = useState(benefitId);
  const [resolvedLocationId, setResolvedLocationId] =
    useState(businessLocationId);

  // Client-side fallback for SSR-missing IDs
  useEffect(() => {
    if (resolvedBenefitId && resolvedLocationId) return;
    if (!isAuthenticated) return;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) return;
    void (async () => {
      try {
        const bizRes = await fetch(`${apiUrl}/api/businesses/${businessSlug}`);
        if (!bizRes.ok) return;
        const bizPayload = (await bizRes.json()) as {
          data?: { id?: string; businessLocationId?: string };
        };
        const locId = bizPayload.data?.businessLocationId;
        const bizId = bizPayload.data?.id;
        if (locId) setResolvedLocationId(locId);
        if (!bizId) return;
        const beneRes = await fetch(
          `${apiUrl}/api/businesses/${bizId}/benefits`,
        );
        if (!beneRes.ok) return;
        const benePayload = (await beneRes.json()) as {
          data?: { id?: string }[];
        };
        const firstId = benePayload.data?.[0]?.id;
        if (firstId) setResolvedBenefitId(firstId);
      } catch {
        /* silent */
      }
    })();
  }, [businessSlug, resolvedBenefitId, resolvedLocationId, isAuthenticated]);

  // Poll for partner confirmation
  useEffect(() => {
    if (phase !== "code" || !redemptionId) return;
    const id = setInterval(async () => {
      try {
        const { data } = await createClient()
          .from("redemptions")
          .select("status")
          .eq("id", redemptionId)
          .single();
        const s = (data as { status?: string } | null)?.status;
        if (s === "redeemed") {
          setPhase("confirmed");
          // Atualiza as utilizações que restam.
          router.refresh();
        } else if (s === "expired") {
          setErrorMessage(
            "O código expirou sem ser confirmado pelo parceiro. Pode gerar um novo.",
          );
          setPhase("error");
        }
      } catch {
        /* retry */
      }
    }, 3000);
    return () => clearInterval(id);
  }, [phase, redemptionId, router]);

  // Backdrop click — closes only in safe phases, with delay to avoid accidental close on open
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      function handleClick(e: MouseEvent) {
        if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
          if (phase === "code" || phase === "error" || phase === "saved") {
            setOpen(false);
            setPhase("idle");
          }
        }
      }
      document.addEventListener("mousedown", handleClick);
      return () => document.removeEventListener("mousedown", handleClick);
    }, 300);
    return () => clearTimeout(timer);
  }, [open, phase]);

  // Lock body scroll while sheet is open to prevent page scroll on mobile
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    const prevRoot = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      document.documentElement.style.overflow = prevRoot;
    };
  }, [open]);

  function translateError(raw?: string): string {
    if (!raw) return "Não foi possível iniciar a utilização. Tente novamente.";
    if (/membership/i.test(raw))
      return "Precisa de uma adesão ativa para usar este benefício.";
    if (/limit reached/i.test(raw))
      return "Já atingiu o limite de utilizações deste benefício neste ciclo.";
    if (/not available today/i.test(raw))
      return "Este benefício não está disponível hoje.";
    if (/not available at this time/i.test(raw))
      return "Este benefício não está disponível a esta hora.";
    if (/outside its validity/i.test(raw))
      return "Este benefício está fora do período de validade.";
    if (/not available/i.test(raw))
      return "Benefício não disponível de momento.";
    if (/expired/i.test(raw)) return "O código expirou. Pode gerar um novo.";
    return raw;
  }

  async function redeem() {
    setPhase("loading");
    setOpen(true);
    setCode(undefined);
    setRedemptionId(undefined);
    setErrorMessage(undefined);

    if (!resolvedBenefitId || !resolvedLocationId) {
      await new Promise((r) => setTimeout(r, 800));
    }

    try {
      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const token = session?.access_token;
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!token || !apiUrl)
        throw new Error("Sessão expirada. Recarregue a página.");
      const bId = resolvedBenefitId;
      const lId = resolvedLocationId;
      if (!bId || !lId)
        throw new Error(
          "Benefício temporariamente indisponível. Recarregue a página.",
        );
      const response = await fetch(`${apiUrl}/api/me/redemptions/attempt`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ benefit_id: bId, business_location_id: lId }),
      });
      const payload = (await response.json()) as {
        data?: { redemption_id?: string; manual_code?: string };
        message?: string;
      };
      if (!response.ok || !payload.data) throw new Error(payload.message);
      setCode(payload.data.manual_code);
      setRedemptionId(payload.data.redemption_id);
      setPhase("code");
    } catch (err) {
      setErrorMessage(
        translateError(err instanceof Error ? err.message : undefined),
      );
      setPhase("error");
    }
  }

  // ── Non-authenticated ─────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div
        className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-[60] border-t border-olive-900/10 bg-white/95 px-5 py-3 backdrop-blur-sm sm:bottom-0 lg:hidden"
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-xs text-olive-600">Benefício Clube</p>
            <p className="truncate text-sm font-semibold text-olive-900">
              {businessName}
            </p>
          </div>
          <a
            href={`/entrar?redirectTo=${encodeURIComponent(`/explorar/${businessSlug}`)}`}
            className="bg-gold-500 hover:bg-gold-500/90 flex-none rounded-full px-6 py-3 text-sm font-semibold text-olive-900 transition"
          >
            Entrar para usar
          </a>
        </div>
      </div>
    );
  }

  // ── Authenticated ─────────────────────────────────────────────────────────
  return (
    <>
      {/* Backdrop — separate from sheet so it doesn't conflict with fixed positioning */}
      {open && (
        <div
          className="fixed inset-0 z-[65] bg-olive-900/30 backdrop-blur-sm"
          aria-hidden="true"
        />
      )}

      {/* Bottom sheet — must NOT have `relative` class (would override `fixed` in some CSS engines) */}
      {open && (
        <div
          ref={sheetRef}
          className="fixed inset-0 z-[70] h-[100dvh] max-h-[100dvh] w-full max-w-full touch-pan-y overflow-y-auto overscroll-contain rounded-none bg-white shadow-2xl sm:inset-x-0 sm:inset-y-auto sm:bottom-0 sm:h-auto sm:max-h-[calc(100dvh-0.5rem)] sm:rounded-t-3xl"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          {/* Handle + close button — inner wrapper is relative */}
          <div className="relative flex justify-center pt-3 pb-1">
            <div className="h-1 w-10 rounded-full bg-olive-900/15" />
            {phase !== "confirmed" && (
              <button
                type="button"
                aria-label="Fechar"
                onClick={() => {
                  setOpen(false);
                  setPhase("idle");
                }}
                className="absolute top-0 right-4 flex h-7 w-7 items-center justify-center rounded-full bg-olive-900/8 text-olive-700 transition hover:bg-olive-900/15"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>

          <div className="min-w-0 px-5 pt-2 pb-6">
            {phase === "loading" && (
              <div className="flex flex-col items-center gap-3 py-8">
                <svg
                  className="h-6 w-6 animate-spin text-olive-700"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
                <p className="text-sm text-olive-600">A preparar código…</p>
              </div>
            )}

            {phase === "error" && (
              <div className="py-4">
                <p className="text-wine-700 font-semibold">
                  Não foi possível iniciar
                </p>
                <p className="mt-2 text-sm text-olive-600">{errorMessage}</p>
                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => void redeem()}
                    className="flex-1 rounded-full bg-olive-900 py-2.5 text-sm font-semibold text-white"
                  >
                    Tentar novamente
                  </button>
                  <button
                    onClick={() => {
                      setOpen(false);
                      setPhase("idle");
                    }}
                    className="rounded-full border border-olive-900/20 px-4 py-2.5 text-sm font-semibold text-olive-700"
                  >
                    Fechar
                  </button>
                </div>
              </div>
            )}

            {phase === "code" && (
              <div className="space-y-4">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-olive-900 text-[11px] font-bold text-white">
                      1
                    </span>
                    <p className="text-sm font-semibold text-olive-900">
                      Mostre o código ao parceiro
                    </p>
                  </div>
                  <div className="rounded-2xl bg-olive-900 py-7 text-center">
                    <p className="font-mono text-5xl font-bold tracking-[0.35em] text-white">
                      {code}
                    </p>
                    <p className="mt-2">
                      <CountdownTimer
                        seconds={CODE_TTL}
                        onExpire={() => {
                          if (phase === "code") {
                            setErrorMessage(
                              "O código expirou. O parceiro não confirmou a tempo. Pode gerar um novo.",
                            );
                            setPhase("error");
                          }
                        }}
                      />
                    </p>
                  </div>
                </div>
                <div className="bg-cream-50 flex items-center gap-3 rounded-xl border border-olive-900/8 px-4 py-3">
                  <svg
                    className="h-4 w-4 shrink-0 animate-spin text-olive-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  <p className="text-xs text-olive-600">
                    A aguardar confirmação do parceiro…
                  </p>
                </div>
              </div>
            )}

            {(phase === "confirmed" || phase === "saved") && redemptionId && (
              <div className="space-y-4">
                {phase === "confirmed" && (
                  <div className="flex items-center gap-2 rounded-xl bg-olive-700/10 px-3 py-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-olive-700 text-xs text-white">
                      ✓
                    </span>
                    <div>
                      <p className="text-sm font-bold text-olive-900">
                        Código confirmado pelo parceiro!
                      </p>
                      <p className="text-xs text-olive-500">
                        Registe agora os valores e avalie a sua visita.
                      </p>
                    </div>
                  </div>
                )}
                <RecordSavingsForm
                  redemptionId={redemptionId}
                  businessName={businessName}
                  businessSlug={businessSlug}
                  onSaved={() => setPhase("saved")}
                />
                {phase === "saved" && (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setPhase("idle");
                    }}
                    className="w-full text-center text-sm font-semibold text-olive-700 underline"
                  >
                    Fechar
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sticky bar */}
      <div
        className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-[60] border-t border-olive-900/10 bg-white/95 px-5 py-3 backdrop-blur-sm sm:bottom-0 lg:hidden"
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-xs text-olive-600">
              {benefitUsed ? "Selos Daqui" : "Benefício Clube"}
            </p>
            <p className="truncate text-sm font-semibold text-olive-900">
              {businessName}
            </p>
          </div>

          {benefitUsed ? (
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("selos-daqui")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="flex-none rounded-full bg-olive-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-olive-900/90"
            >
              Acumular selos
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void redeem()}
              disabled={
                phase === "loading" || phase === "code" || phase === "confirmed"
              }
              className="bg-gold-500 hover:bg-gold-500/90 flex-none rounded-full px-6 py-3 text-sm font-semibold text-olive-900 transition disabled:opacity-60"
            >
              {phase === "code" || phase === "confirmed"
                ? "Em curso…"
                : "Usar benefício"}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
