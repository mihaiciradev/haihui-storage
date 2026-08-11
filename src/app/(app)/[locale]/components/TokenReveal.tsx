"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { CreatedLocation } from "@/lib/locations";
import VendorQr from "./VendorQr";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t py-2.5" style={{ borderColor: "var(--rule-soft)" }}>
      <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
        {label}
      </span>
      <span className="mono break-all text-right text-[13px]" style={{ color: "var(--ink)" }}>
        {value}
      </span>
    </div>
  );
}

export default function TokenReveal({
  result,
  onDone,
}: {
  result: CreatedLocation;
  onDone: () => void;
}) {
  const t = useTranslations("admin.token");
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(result.location_login_token);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked — the token stays visible/selectable for manual copy.
    }
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-2xl"
          style={{ background: "var(--go-tint)", color: "var(--go)" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M20 7 9 18l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <h1 className="grotesk m-0 text-[22px] font-extrabold" style={{ color: "var(--ink)" }}>
            {t("title")}
          </h1>
          <p className="m-0 text-[13.5px]" style={{ color: "var(--ink-soft)" }}>
            {t("subtitle")}
          </p>
        </div>
      </div>

      <div
        className="mt-6 rounded-2xl border-[1.5px] p-5"
        style={{ borderColor: "var(--brass)", background: "var(--brass-tint)" }}
      >
        <p className="mono m-0 text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--brass-deep)" }}>
          {t("tokenLabel")}
        </p>
        <p
          className="mono m-0 mt-2 break-all rounded-xl border-[1.5px] px-4 py-3 text-[15px] font-bold"
          style={{ borderColor: "var(--rule)", background: "var(--surface)", color: "var(--ink)" }}
        >
          {result.location_login_token}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copy}
            className="grotesk rounded-xl px-5 py-2.5 text-[14px] font-bold text-white"
            style={{ background: "var(--navy)" }}
          >
            {copied ? t("copied") : t("copy")}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="mono text-[13px] font-bold underline"
            style={{ color: "var(--navy)" }}
          >
            {t("print")}
          </button>
        </div>
        <p className="m-0 mt-4 text-[13px] font-medium" style={{ color: "var(--stop)" }}>
          {t("warning")}
        </p>
      </div>

      <div className="mt-6">
        <VendorQr token={result.location_login_token} />
      </div>

      <div className="mt-6">
        <InfoRow label={t("slugLabel")} value={result.slug} />
        <InfoRow label={t("utmLabel")} value={result.utm_code} />
        <InfoRow label={t("ownerStaffLabel")} value={result.owner_staff_id} />
      </div>

      <button
        type="button"
        onClick={onDone}
        className="grotesk mt-8 w-full rounded-xl px-6 py-3.5 text-[15px] font-bold text-white"
        style={{ background: "var(--navy)" }}
      >
        {t("done")}
      </button>
    </div>
  );
}
