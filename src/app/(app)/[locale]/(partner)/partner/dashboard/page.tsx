"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { isStatus } from "@/lib/api";
import { useApiQuery } from "@/lib/useApiQuery";
import {
  shortTime,
  weekdayLabel,
  WEEKDAYS,
  type LocationStatus,
  type PartnerLocation,
} from "@/lib/locations";
import AuthGuard from "../../../components/AuthGuard";
import PanelShell from "../../../components/PanelShell";
import Spinner from "../../../components/Spinner";

function statusColor(status: LocationStatus): { bg: string; fg: string } {
  if (status === "active") return { bg: "var(--go-tint)", fg: "var(--go)" };
  if (status === "paused") return { bg: "var(--brass-tint)", fg: "var(--brass-deep)" };
  return { bg: "var(--stop-tint)", fg: "var(--stop)" };
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t py-3.5" style={{ borderColor: "var(--rule-soft)" }}>
      <p className="mono m-0 text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
        {label}
      </p>
      <div className="mt-1.5 text-[14.5px]" style={{ color: "var(--ink)" }}>
        {children}
      </div>
    </div>
  );
}

function OwnerPanel() {
  const t = useTranslations("partner.panel");
  const tDash = useTranslations("partner.dashboard");
  const tStatus = useTranslations("common.status");
  const tItems = useTranslations("common.itemTypes");
  const tShared = useTranslations("shared");
  const tGuide = useTranslations("guide");
  const locale = useLocale();
  const { state, reload } = useApiQuery<PartnerLocation>("/partner/location");

  if (state.status === "loading") {
    return <Spinner />;
  }

  if (state.status === "error") {
    // Signed-in staff who aren't the owner get 403 — show the plain dashboard.
    if (isStatus(state.error, 403)) {
      return (
        <div className="text-center">
          <h1 className="grotesk m-0 text-[22px] font-extrabold" style={{ color: "var(--ink)" }}>
            {tDash("title")}
          </h1>
          <p className="m-0 mt-2 text-[14.5px]" style={{ color: "var(--ink-soft)" }}>
            {tDash("body")}
          </p>
          <Link
            href="/partner/guide"
            className="mono mt-4 inline-block text-[13px] font-bold underline"
            style={{ color: "var(--navy)" }}
          >
            {tGuide("link")} →
          </Link>
        </div>
      );
    }
    return (
      <div>
        <p className="m-0 text-[15px]" style={{ color: "var(--stop)" }}>
          {t("loadError")}
        </p>
        <button onClick={reload} className="mono mt-3 text-[13px] font-bold underline" style={{ color: "var(--navy)" }}>
          {tShared("retry")}
        </button>
      </div>
    );
  }

  const loc = state.data;
  const c = statusColor(loc.status);
  const statusLabel =
    loc.status === "active" ? tStatus("active") : loc.status === "paused" ? tStatus("paused") : tStatus("delisted");
  const itemLabel = (it: string) =>
    it === "bag" ? tItems("bag") : it === "trolley" ? tItems("trolley") : it === "oversized" ? tItems("oversized") : it;
  const hoursByDay = new Map(loc.hours.map((h) => [h.weekday, h]));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="grotesk m-0 text-[26px] font-extrabold" style={{ color: "var(--ink)" }}>
          {loc.name}
        </h1>
        <span
          className="mono inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.04em]"
          style={{ background: c.bg, color: c.fg }}
        >
          {statusLabel}
        </span>
      </div>

      <Link
        href="/partner/guide"
        className="mono mt-2 inline-block text-[13px] font-bold underline"
        style={{ color: "var(--navy)" }}
      >
        {tGuide("link")} →
      </Link>

      <div className="mt-6">
        <Row label={t("addressLabel")}>
          {loc.address}
          <span style={{ color: "var(--ink-soft)" }}> · {loc.city_slug}</span>
        </Row>

        <Row label={t("shareLabel")}>
          <span className="grotesk text-[18px] font-extrabold" style={{ color: "var(--navy)" }}>
            {loc.revenue_share_pct}%
          </span>
        </Row>

        <Row label={t("itemsLabel")}>
          <ul className="m-0 flex flex-col gap-1 p-0" style={{ listStyle: "none" }}>
            {loc.item_types.map((it) => (
              <li key={it.item_type} className="flex justify-between gap-4">
                <span>{itemLabel(it.item_type)}</span>
                <span className="mono" style={{ color: "var(--ink-soft)" }}>
                  {t("capacityUnit", { count: it.daily_capacity })}
                </span>
              </li>
            ))}
          </ul>
        </Row>

        <Row label={t("hoursLabel")}>
          <ul className="m-0 flex flex-col gap-1 p-0" style={{ listStyle: "none" }}>
            {WEEKDAYS.map((w) => {
              const h = hoursByDay.get(w);
              return (
                <li key={w} className="flex justify-between gap-4">
                  <span className="capitalize">{weekdayLabel(w, locale)}</span>
                  <span className="mono" style={{ color: h ? "var(--ink)" : "var(--ink-soft)" }}>
                    {h ? `${shortTime(h.open_time)}–${shortTime(h.close_time)}` : t("closed")}
                  </span>
                </li>
              );
            })}
          </ul>
        </Row>

        <Row label={t("strikesLabel")}>
          <span style={{ color: loc.strike_count > 0 ? "var(--stop)" : "var(--ink)" }}>{loc.strike_count}</span>
        </Row>

        {(loc.google_maps_url || loc.google_review_url) && (
          <Row label={t("linksLabel")}>
            <div className="flex flex-wrap gap-4">
              {loc.google_maps_url && (
                <a href={loc.google_maps_url} target="_blank" rel="noopener noreferrer" className="font-bold underline" style={{ color: "var(--navy)" }}>
                  {t("mapsLink")}
                </a>
              )}
              {loc.google_review_url && (
                <a href={loc.google_review_url} target="_blank" rel="noopener noreferrer" className="font-bold underline" style={{ color: "var(--navy)" }}>
                  {t("reviewLink")}
                </a>
              )}
            </div>
          </Row>
        )}

        <Row label={t("utmLabel")}>
          <span className="mono text-[13px]" style={{ color: "var(--ink-soft)" }}>
            {loc.utm_code}
          </span>
        </Row>
      </div>
    </div>
  );
}

export default function PartnerDashboardPage() {
  return (
    <AuthGuard endpoint="/partner/me" redirectTo="/partner">
      <PanelShell logoutEndpoint="/partner/auth/logout" logoutRedirect="/partner">
        <OwnerPanel />
      </PanelShell>
    </AuthGuard>
  );
}
