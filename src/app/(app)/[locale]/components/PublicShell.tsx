"use client";

import type { ReactNode } from "react";
import { useLocale } from "next-intl";
import Logo from "./Logo";
import AppFooter from "./AppFooter";
import AccountLink from "@/components/AccountLink";

/** Slim public chrome for the traveler-facing booking pages. */
export default function PublicShell({ children }: { children: ReactNode }) {
  const locale = useLocale();
  return (
    <div className="relative flex flex-1 flex-col">
      <header
        className="sticky top-0 z-30 border-b backdrop-blur"
        style={{ borderColor: "var(--rule)", background: "color-mix(in srgb, var(--paper) 88%, transparent)" }}
      >
        <div className="mx-auto flex w-full max-w-[900px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          {/* Plain anchor: home is the marketing root ("/"), outside the [locale] tree. */}
          <a href="/" aria-label="Haihui Storage">
            <Logo />
          </a>
          <AccountLink lang={locale === "en" ? "en" : "ro"} />
        </div>
      </header>
      <main className="mx-auto w-full max-w-[900px] flex-1 px-5 py-8 sm:px-8">{children}</main>
      <AppFooter />
    </div>
  );
}
