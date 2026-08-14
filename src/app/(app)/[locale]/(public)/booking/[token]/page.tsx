"use client";

import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { isStatus } from "@/lib/api";
import { useApiQuery } from "@/lib/useApiQuery";
import { formatDate, formatRon, type Booking } from "@/lib/locations";
import PublicShell from "../../../components/PublicShell";
import Spinner from "../../../components/Spinner";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-t py-3" style={{ borderColor: "var(--rule-soft)" }}>
      <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
        {label}
      </span>
      <div className="text-right text-[14px]" style={{ color: "var(--ink)" }}>
        {children}
      </div>
    </div>
  );
}

function BookingStatus() {
  const t = useTranslations("book.status");
  const tItems = useTranslations("common.itemTypes");
  const locale = useLocale();
  const params = useParams<{ token: string }>();
  const { state } = useApiQuery<Booking>(`/bookings/${params.token}`);

  const itemLabel = (it: string) =>
    it === "bag" ? tItems("bag") : it === "trolley" ? tItems("trolley") : it === "oversized" ? tItems("oversized") : it;

  if (state.status === "loading") return <Spinner />;

  if (state.status === "error") {
    return (
      <p className="mt-6 text-center text-[15px]" style={{ color: "var(--stop)" }}>
        {isStatus(state.error, 404) ? t("notFound") : t("loadError")}
      </p>
    );
  }

  const b = state.data;

  return (
    <div className="mx-auto max-w-[520px]">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: "var(--go-tint)", color: "var(--go)" }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M20 7 9 18l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <h1 className="grotesk m-0 text-[24px] font-extrabold" style={{ color: "var(--ink)" }}>
            {t("title")}
          </h1>
          <p className="mono m-0 text-[13px]" style={{ color: "var(--ink-soft)" }}>
            {b.code}
          </p>
        </div>
      </div>

      <div
        className="mt-6 flex flex-col items-center gap-3 rounded-2xl border-[1.5px] p-5"
        style={{ borderColor: "var(--rule)", background: "var(--surface)", boxShadow: "var(--shadow)" }}
      >
        <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
          {t("qrLabel")}
        </span>
        <div className="rounded-xl bg-white p-3">
          {/* Public QR image served by the API — no auth needed. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.qr_url} alt={b.code} width={180} height={180} />
        </div>
      </div>

      <div className="mt-5 rounded-2xl border-[1.5px] p-5" style={{ borderColor: "var(--rule)", background: "var(--surface)", boxShadow: "var(--shadow)" }}>
        <Row label={t("stateLabel")}>
          <span
            className="mono inline-block rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em]"
            style={{ background: "var(--go-tint)", color: "var(--go)" }}
          >
            {b.status === "confirmed" ? t("confirmed") : b.status}
          </span>
        </Row>
        {b.pickup_date && b.pickup_date > b.storage_date ? (
          <>
            <Row label={t("dropoffLabel")}>{formatDate(b.storage_date, locale)}</Row>
            <Row label={t("pickupLabel")}>{formatDate(b.pickup_date, locale)}</Row>
          </>
        ) : (
          <Row label={t("dateLabel")}>{formatDate(b.storage_date, locale)}</Row>
        )}
        <Row label={t("itemsLabel")}>
          <div className="flex flex-col items-end gap-0.5">
            {b.items.map((it) => (
              <span key={it.item_type}>
                {it.qty} × {itemLabel(it.item_type)}
              </span>
            ))}
          </div>
        </Row>
        <Row label={t("locationLabel")}>
          <div className="flex flex-col items-end">
            <span className="font-bold">{b.location_name}</span>
            <span className="text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
              {b.location_address}
            </span>
          </div>
        </Row>
        <Row label={t("totalLabel")}>
          <span className="grotesk text-[18px] font-extrabold" style={{ color: "var(--navy)" }}>
            {formatRon(b.amount_total, locale)}
          </span>
        </Row>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="m-0 text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
          {t("savedNote")}
        </p>
        <Link href={`/l/${b.location_slug}`} className="mono whitespace-nowrap text-[13px] font-bold underline" style={{ color: "var(--navy)" }}>
          {t("viewLocation")}
        </Link>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <PublicShell>
      <BookingStatus />
    </PublicShell>
  );
}
