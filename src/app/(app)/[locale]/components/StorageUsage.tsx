"use client";

import { useLocale, useTranslations } from "next-intl";
import { useApiQuery } from "@/lib/useApiQuery";
import { formatBytes, type AdminUsage } from "@/lib/locations";

// Matches the backend's alert thresholds: amber at 80%, red at 95%.
function barColor(pct: number): string {
  if (pct > 0.95) return "var(--stop)";
  if (pct > 0.8) return "var(--brass-deep)";
  return "var(--navy)";
}

function UsageBar({ label, pct }: { label: string; pct: number }) {
  const width = Math.min(100, Math.max(0, pct * 100));
  // Show whole-percent normally, two decimals for tiny values so it isn't "0%".
  const shown = pct >= 0.01 ? Math.round(pct * 100) : Math.round(pct * 10000) / 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-[12.5px]">
        <span style={{ color: "var(--ink-soft)" }}>{label}</span>
        <span className="mono" style={{ color: "var(--ink-soft)" }}>
          {shown}%
        </span>
      </div>
      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full" style={{ background: "var(--rule)" }}>
        <div className="h-full rounded-full" style={{ width: `${width}%`, background: barColor(pct) }} />
      </div>
    </div>
  );
}

export default function StorageUsage() {
  const t = useTranslations("admin.usage");
  const locale = useLocale();
  const { state } = useApiQuery<AdminUsage>("/admin/usage");

  if (state.status === "loading") return null;

  if (state.status === "error") {
    return (
      <p className="mt-6 text-[13px]" style={{ color: "var(--ink-soft)" }}>
        {t("loadError")}
      </p>
    );
  }

  const r = state.data.r2;
  const nf = new Intl.NumberFormat(locale === "en" ? "en" : "ro");

  return (
    <div
      className="mt-6 rounded-2xl border-[1.5px] p-5"
      style={{ borderColor: "var(--rule)", background: "var(--surface)", boxShadow: "var(--shadow)" }}
    >
      <div className="flex items-center justify-between">
        <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
          {t("title")}
        </span>
        <span className="mono text-[11px]" style={{ color: "var(--ink-soft)" }}>
          {r.month}
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        <UsageBar
          label={t("storageLine", {
            used: formatBytes(r.storage_bytes),
            total: formatBytes(r.storage_limit_bytes),
          })}
          pct={r.storage_pct}
        />
        <UsageBar
          label={t("uploadsLine", {
            used: nf.format(r.uploads_this_month),
            total: nf.format(r.class_a_limit_month),
          })}
          pct={r.class_a_pct}
        />
      </div>

      {!r.class_b_tracked && (
        <p className="m-0 mt-3 text-[11.5px]" style={{ color: "var(--ink-soft)" }}>
          {t("readNote")}
        </p>
      )}
    </div>
  );
}
