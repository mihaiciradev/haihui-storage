"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { QRCodeSVG } from "qrcode.react";

/**
 * Renders the vendor login QR for a location: the QR encodes the current
 * origin's /partner/{token} URL (what the shop's physical QR points at), plus
 * the link, a copy button, and print.
 */
export default function VendorQr({ token }: { token: string }) {
  const t = useTranslations("admin.token");
  const [copied, setCopied] = useState(false);
  // Set after mount so SSR and first client render agree (avoids a hydration
  // mismatch); origin is only known in the browser.
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const url = `${origin}/partner/${token}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked — the link stays visible/selectable below.
    }
  }

  return (
    <div
      className="flex flex-col items-center gap-3 rounded-2xl border-[1.5px] p-5"
      style={{ borderColor: "var(--rule)", background: "var(--surface)" }}
    >
      <span
        className="mono text-[11px] font-bold uppercase tracking-[0.1em]"
        style={{ color: "var(--ink-soft)" }}
      >
        {t("qrLabel")}
      </span>
      <div className="rounded-xl bg-white p-3">
        <QRCodeSVG value={url} size={168} level="M" bgColor="#ffffff" fgColor="#1d2a3a" />
      </div>
      <p className="mono break-all text-center text-[11px]" style={{ color: "var(--ink-soft)" }}>
        {url}
      </p>
      <div className="flex gap-4">
        <button
          type="button"
          onClick={copyLink}
          className="mono text-[13px] font-bold underline"
          style={{ color: "var(--navy)" }}
        >
          {copied ? t("linkCopied") : t("copyLink")}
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
    </div>
  );
}
