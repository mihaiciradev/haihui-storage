"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { api } from "@/lib/api";
import { useApiQuery } from "@/lib/useApiQuery";
import { formatDate, formatRon, type BookingStatus, type TravelerBooking } from "@/lib/locations";
import AuthGuard from "../../components/AuthGuard";
import PublicShell from "../../components/PublicShell";
import LogoutButton from "../../components/LogoutButton";
import Spinner from "../../components/Spinner";

function statusColor(status: BookingStatus): { bg: string; fg: string } {
  if (status === "confirmed") return { bg: "var(--navy-tint)", fg: "var(--navy)" };
  if (status === "stored") return { bg: "var(--brass-tint)", fg: "var(--brass-deep)" };
  if (status === "cancelled") return { bg: "var(--stop-tint)", fg: "var(--stop)" };
  return { bg: "var(--go-tint)", fg: "var(--go)" };
}

function BookingRow({ b }: { b: TravelerBooking }) {
  const t = useTranslations("traveler.cont");
  const tStatus = useTranslations("partner.ops");
  const tItems = useTranslations("common.itemTypes");
  const locale = useLocale();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [status, setStatus] = useState<BookingStatus>(b.status);
  const [confirming, setConfirming] = useState(false);
  const [cancelState, setCancelState] = useState<"idle" | "cancelling" | "error">("idle");

  const c = statusColor(status);
  const statusLabel =
    status === "confirmed"
      ? tStatus("statusConfirmed")
      : status === "stored"
        ? tStatus("statusStored")
        : status === "cancelled"
          ? tStatus("statusCancelled")
          : tStatus("statusReleased");
  const itemLabel = (it: string) =>
    it === "bag" ? tItems("bag") : it === "trolley" ? tItems("trolley") : it === "oversized" ? tItems("oversized") : it;

  async function resend() {
    setState("sending");
    try {
      await api.post(`/bookings/${b.id}/resend`);
      setState("sent");
    } catch {
      setState("error");
    }
  }

  async function cancel() {
    setCancelState("cancelling");
    try {
      const updated = await api.post<TravelerBooking>(`/bookings/${b.id}/cancel`);
      setStatus(updated.status);
      setConfirming(false);
      setCancelState("idle");
    } catch {
      setCancelState("error");
    }
  }

  return (
    <div
      className="rounded-2xl border-[1.5px] p-5"
      style={{ borderColor: "var(--rule)", background: "var(--surface)", boxShadow: "var(--shadow)" }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="mono text-[15px] font-bold" style={{ color: "var(--ink)" }}>
            {b.code}
          </span>
          <span className="block text-[13px]" style={{ color: "var(--ink-soft)" }}>
            {b.location_name}
          </span>
        </div>
        <span
          className="mono shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em]"
          style={{ background: c.bg, color: c.fg }}
        >
          {statusLabel}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="text-[13.5px]" style={{ color: "var(--ink)" }}>
          {b.pickup_date && b.pickup_date > b.storage_date
            ? `${formatDate(b.storage_date, locale)} → ${formatDate(b.pickup_date, locale)}`
            : formatDate(b.storage_date, locale)}
        </span>
        <span className="grotesk text-[17px] font-extrabold" style={{ color: "var(--navy)" }}>
          {formatRon(b.amount_total, locale)}
        </span>
      </div>

      <div className="mt-1 text-[13px]" style={{ color: "var(--ink-soft)" }}>
        {b.items.map((it) => `${it.qty} × ${itemLabel(it.item_type)}`).join(", ")}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-3" style={{ borderColor: "var(--rule-soft)" }}>
        <button
          type="button"
          onClick={resend}
          disabled={state === "sending"}
          className="mono text-[12.5px] font-bold underline disabled:opacity-50"
          style={{ color: "var(--navy)" }}
        >
          {state === "sending" ? t("resending") : t("resend")}
        </button>
        {state === "sent" && (
          <span className="text-[12.5px]" style={{ color: "var(--go)" }}>
            {t("resent")}
          </span>
        )}
        {state === "error" && (
          <span className="text-[12.5px]" style={{ color: "var(--stop)" }}>
            {t("resendError")}
          </span>
        )}

        {status === "confirmed" &&
          (confirming ? (
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-[12.5px]" style={{ color: "var(--ink)" }}>
                {t("cancelConfirm")}
              </span>
              <button
                type="button"
                onClick={cancel}
                disabled={cancelState === "cancelling"}
                className="mono text-[12.5px] font-bold underline disabled:opacity-50"
                style={{ color: "var(--stop)" }}
              >
                {cancelState === "cancelling" ? t("cancelling") : t("cancelYes")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirming(false);
                  setCancelState("idle");
                }}
                disabled={cancelState === "cancelling"}
                className="mono text-[12.5px] font-bold underline disabled:opacity-50"
                style={{ color: "var(--ink-soft)" }}
              >
                {t("cancelNo")}
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="mono text-[12.5px] font-bold underline"
              style={{ color: "var(--stop)" }}
            >
              {t("cancel")}
            </button>
          ))}
        {cancelState === "error" && (
          <span className="text-[12.5px]" style={{ color: "var(--stop)" }}>
            {t("cancelError")}
          </span>
        )}
      </div>
    </div>
  );
}

function BookingHistory() {
  const t = useTranslations("traveler.cont");
  const { state } = useApiQuery<TravelerBooking[]>("/bookings");

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="grotesk m-0 text-[26px] font-extrabold" style={{ color: "var(--ink)" }}>
            {t("title")}
          </h1>
          <p className="m-0 mt-1 text-[14.5px]" style={{ color: "var(--ink-soft)" }}>
            {t("body")}
          </p>
        </div>
        <Link
          href="/l"
          className="grotesk rounded-xl px-5 py-2.5 text-[14px] font-bold text-white"
          style={{ background: "var(--navy)" }}
        >
          {t("newBooking")}
        </Link>
      </div>

      <div className="mt-8">
        {state.status === "loading" && <Spinner />}

        {state.status === "error" && (
          <p className="m-0 text-[15px]" style={{ color: "var(--stop)" }}>
            {t("loadError")}
          </p>
        )}

        {state.status === "success" && state.data.length === 0 && (
          <p className="m-0 text-[15px]" style={{ color: "var(--ink-soft)" }}>
            {t("empty")}
          </p>
        )}

        {state.status === "success" && state.data.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {state.data.map((b) => (
              <BookingRow key={b.id} b={b} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 border-t pt-5" style={{ borderColor: "var(--rule)" }}>
        <LogoutButton endpoint="/auth/logout" redirectTo="/login" />
      </div>
    </div>
  );
}

export default function ContPage() {
  return (
    <AuthGuard endpoint="/auth/me" redirectTo="/login">
      <PublicShell>
        <BookingHistory />
      </PublicShell>
    </AuthGuard>
  );
}
