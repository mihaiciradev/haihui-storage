"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useApiQuery } from "@/lib/useApiQuery";
import { formatDate, type LocationStatus, type LocationSummary } from "@/lib/locations";
import AuthGuard from "../../components/AuthGuard";
import PanelShell from "../../components/PanelShell";
import Spinner from "../../components/Spinner";
import RotateTokenModal from "../../components/RotateTokenModal";
import StorageUsage from "../../components/StorageUsage";

function statusColor(status: LocationStatus): { bg: string; fg: string } {
  if (status === "active") return { bg: "var(--go-tint)", fg: "var(--go)" };
  if (status === "paused") return { bg: "var(--brass-tint)", fg: "var(--brass-deep)" };
  return { bg: "var(--stop-tint)", fg: "var(--stop)" };
}

function LocationsList() {
  const t = useTranslations("admin.locations");
  const tStatus = useTranslations("common.status");
  const tGuide = useTranslations("guide");
  const tEvents = useTranslations("admin.events");
  const locale = useLocale();
  const { state, reload } = useApiQuery<LocationSummary[]>("/admin/locations");
  const [rotate, setRotate] = useState<{ id: string; name: string } | null>(null);

  const statusLabel = (s: LocationStatus) =>
    s === "active" ? tStatus("active") : s === "paused" ? tStatus("paused") : tStatus("delisted");

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="grotesk m-0 text-[26px] font-extrabold" style={{ color: "var(--ink)" }}>
            {t("title")}
          </h1>
          <p className="m-0 mt-1 text-[14.5px]" style={{ color: "var(--ink-soft)" }}>
            {t("subtitle")}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/admin/guide"
            className="mono text-[13px] font-bold underline"
            style={{ color: "var(--navy)" }}
          >
            {tGuide("link")}
          </Link>
          <Link
            href="/admin/events"
            className="mono text-[13px] font-bold underline"
            style={{ color: "var(--navy)" }}
          >
            {tEvents("link")}
          </Link>
          <Link
            href="/admin/new"
            className="grotesk rounded-xl px-5 py-2.5 text-[14px] font-bold text-white"
            style={{ background: "var(--navy)" }}
          >
            + {t("new")}
          </Link>
        </div>
      </div>

      <StorageUsage />

      {state.status === "loading" && (
        <div className="mt-8">
          <Spinner />
        </div>
      )}

      {state.status === "error" && (
        <div className="mt-8">
          <p className="m-0 text-[15px]" style={{ color: "var(--stop)" }}>
            {t("loadError")}
          </p>
          <button
            onClick={reload}
            className="mono mt-3 text-[13px] font-bold underline"
            style={{ color: "var(--navy)" }}
          >
            {t("reload")}
          </button>
        </div>
      )}

      {state.status === "success" && state.data.length === 0 && (
        <p className="mt-8 text-[15px]" style={{ color: "var(--ink-soft)" }}>
          {t("empty")}
        </p>
      )}

      {state.status === "success" && state.data.length > 0 && (
        <div
          className="mt-8 overflow-x-auto rounded-2xl border-[1.5px]"
          style={{ borderColor: "var(--rule)", boxShadow: "var(--shadow)" }}
        >
          <table className="w-full border-collapse text-[14px]">
            <thead>
              <tr>
                {[t("colName"), t("colCity"), t("colStatus"), t("colCreated")].map((h, i) => (
                  <th
                    key={h}
                    className={`grotesk px-4 py-3 text-[11.5px] font-bold uppercase tracking-[0.04em] text-white ${i > 1 ? "text-right" : "text-left"}`}
                    style={{ background: "var(--navy)" }}
                  >
                    {h}
                  </th>
                ))}
                <th
                  className="grotesk px-4 py-3 text-right text-[11.5px] font-bold uppercase tracking-[0.04em] text-white"
                  style={{ background: "var(--navy)" }}
                >
                  <span className="sr-only">{t("colActions")}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {state.data.map((loc, i) => {
                const c = statusColor(loc.status);
                return (
                  <tr key={loc.id} style={{ background: i % 2 === 1 ? "#FBF9F4" : "var(--surface)" }}>
                    <td className="px-4 py-3" style={{ borderTop: "1px solid var(--rule-soft)" }}>
                      <Link
                        href={`/admin/locations/${loc.id}?name=${encodeURIComponent(loc.name)}`}
                        className="grotesk font-bold underline decoration-transparent transition-colors hover:decoration-current"
                        style={{ color: "var(--navy)" }}
                      >
                        {loc.name}
                      </Link>
                      <span className="mono block text-[11.5px]" style={{ color: "var(--ink-soft)" }}>
                        {loc.slug}
                      </span>
                    </td>
                    <td className="px-4 py-3" style={{ color: "var(--ink-soft)", borderTop: "1px solid var(--rule-soft)" }}>
                      {loc.city_slug}
                    </td>
                    <td className="px-4 py-3 text-right" style={{ borderTop: "1px solid var(--rule-soft)" }}>
                      <span
                        className="mono inline-block rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em]"
                        style={{ background: c.bg, color: c.fg }}
                      >
                        {statusLabel(loc.status)}
                      </span>
                    </td>
                    <td
                      className="mono px-4 py-3 text-right text-[12.5px]"
                      style={{ color: "var(--ink-soft)", borderTop: "1px solid var(--rule-soft)" }}
                    >
                      {formatDate(loc.created_at, locale)}
                    </td>
                    <td className="px-4 py-3 text-right" style={{ borderTop: "1px solid var(--rule-soft)" }}>
                      <button
                        type="button"
                        onClick={() => setRotate({ id: loc.id, name: loc.name })}
                        className="mono whitespace-nowrap text-[12.5px] font-bold underline"
                        style={{ color: "var(--navy)" }}
                      >
                        {t("rotate")}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {rotate && (
        <RotateTokenModal
          locationId={rotate.id}
          locationName={rotate.name}
          onClose={() => setRotate(null)}
        />
      )}
    </div>
  );
}

export default function AdminLocationsPage() {
  return (
    <AuthGuard endpoint="/admin/me" redirectTo="/admin/login">
      <PanelShell logoutEndpoint="/admin/auth/logout" logoutRedirect="/admin/login">
        <LocationsList />
      </PanelShell>
    </AuthGuard>
  );
}
