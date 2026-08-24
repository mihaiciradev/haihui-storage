import type { ReactNode } from "react";
import Link from "next/link";
import AccountLink from "@/components/AccountLink";

/** `right` renders an extra control (e.g. the home language toggle) before the account link. */
export default function Header({ right }: { right?: ReactNode }) {
  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur"
      style={{ borderColor: "var(--rule)", background: "color-mix(in srgb, var(--paper) 88%, transparent)" }}
    >
      <div className="mx-auto flex w-full max-w-[1040px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <img src="/assets/haihui-logo-color.svg" alt="Haihui Storage" width={26} height={33} />
          <span className="grotesk text-[15px] font-bold tracking-[-0.01em]" style={{ color: "var(--ink)" }}>
            Hai<span style={{ color: "var(--brass-deep)" }}>Hui</span>
          </span>
          <span
            className="mono text-[10px] font-medium uppercase tracking-[0.24em]"
            style={{ color: "var(--ink-soft)" }}
          >
            Storage
          </span>
        </Link>

        <div className="flex items-center gap-5">
          <nav className="hidden items-center gap-5 sm:flex">
            <Link
              href="/l"
              className="grotesk text-[13.5px] font-bold transition-colors hover:text-[var(--navy)]"
              style={{ color: "var(--ink-soft)" }}
            >
              Găsește un magazin
            </Link>
            <Link
              href="/business"
              className="grotesk text-[13.5px] font-bold transition-colors hover:text-[var(--navy)]"
              style={{ color: "var(--ink-soft)" }}
            >
              Pentru afaceri
            </Link>
          </nav>
          {right}
          <AccountLink lang="ro" />
        </div>
      </div>
    </header>
  );
}
