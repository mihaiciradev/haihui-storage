"use client";

import { useEffect, useState } from "react";
import { api, isStatus } from "@/lib/api";

type Lang = "ro" | "en";

const COPY: Record<Lang, { account: string; signIn: string }> = {
  ro: { account: "Contul meu", signIn: "Autentificare" },
  en: { account: "My account", signIn: "Sign in" },
};

/**
 * Traveler auth affordance for public headers. Probes `/auth/me` on mount and
 * shows either an account link (signed in) or a sign-in link. Plain anchors and
 * `fetch`, so it works in both the marketing and app route groups. Renders a
 * stable placeholder until the probe resolves to avoid a layout jump.
 */
export default function AccountLink({ lang = "ro" }: { lang?: Lang }) {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const t = COPY[lang];
  const prefix = lang === "en" ? "/en" : "";

  useEffect(() => {
    let cancelled = false;
    api
      .get("/auth/me")
      .then(() => !cancelled && setAuthed(true))
      .catch((err) => {
        if (cancelled) return;
        setAuthed(isStatus(err, 401) ? false : null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (authed === null) {
    // Unknown (probing or API unreachable): reserve space, show nothing.
    return <span aria-hidden className="inline-block h-9 w-[92px]" />;
  }

  if (authed) {
    return (
      <a
        href={`${prefix}/cont`}
        className="grotesk inline-flex items-center gap-2 rounded-xl border-[1.5px] px-4 py-2 text-[13.5px] font-bold transition-colors hover:border-[var(--navy)]"
        style={{ borderColor: "var(--rule)", color: "var(--navy)", background: "var(--surface)" }}
      >
        <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: "var(--go)" }} />
        {t.account}
      </a>
    );
  }

  return (
    <a
      href={`${prefix}/login`}
      className="grotesk inline-flex items-center rounded-xl px-4 py-2 text-[13.5px] font-bold text-white transition-transform hover:-translate-y-0.5"
      style={{ background: "var(--navy)" }}
    >
      {t.signIn}
    </a>
  );
}
