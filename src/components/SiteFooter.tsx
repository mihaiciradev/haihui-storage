import type { CSSProperties } from "react";

type Lang = "ro" | "en";

/** Company registration + contact — single source of truth for the footer. */
const COMPANY = {
  legal: "WEBBINGHUB S.R.L. · CUI RO49317150 · Reg. Com. J2023004928352",
  email: "support@webbinghub.io",
  phone: "+40 736 394 784",
  phoneHref: "tel:+40736394784",
};

const COPY: Record<Lang, {
  tagline: string;
  productTitle: string;
  companyTitle: string;
  find: string;
  business: string;
  partner: string;
  legalData: string;
  contact: string;
  rights: string;
  anpc: string;
}> = {
  ro: {
    tagline: "Lasă bagajul, du-te haihui prin oraș.",
    productTitle: "Haihui",
    companyTitle: "Companie",
    find: "Găsește un magazin",
    business: "Pentru afaceri",
    partner: "Autentificare partener",
    legalData: "Date legale",
    contact: "Contact",
    rights: "Toate drepturile rezervate.",
    anpc: "ANPC — Soluționarea Alternativă a Litigiilor",
  },
  en: {
    tagline: "Drop your bag, go explore the city.",
    productTitle: "Haihui",
    companyTitle: "Company",
    find: "Find a shop",
    business: "For business",
    partner: "Partner sign-in",
    legalData: "Legal notice",
    contact: "Contact",
    rights: "All rights reserved.",
    anpc: "ANPC — Consumer dispute resolution (SAL)",
  },
};

const linkClass =
  "mono text-[12.5px] tracking-[0.01em] transition-colors hover:text-[var(--ink)]";
const linkStyle: CSSProperties = { color: "var(--ink-soft)" };

/**
 * Shared site footer — identical chrome across the marketing site and the app.
 * Plain anchors (no next-intl) so it renders in both route groups. `lang`
 * selects the copy; company data stays constant.
 */
export default function SiteFooter({ lang = "ro" }: { lang?: Lang }) {
  const t = COPY[lang];
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t"
      style={{ borderColor: "var(--rule)", background: "var(--surface)" }}
    >
      <div className="mx-auto w-full max-w-[1040px] px-5 py-11 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="/" className="inline-flex items-center gap-2.5" aria-label="Haihui Storage">
              <img src="/assets/haihui-logo-color.svg" alt="" width={26} height={33} />
              <span className="grotesk text-[16px] font-bold tracking-[-0.01em]" style={{ color: "var(--ink)" }}>
                Hai<span style={{ color: "var(--brass-deep)" }}>Hui</span>
              </span>
              <span
                className="mono text-[10px] font-medium uppercase tracking-[0.24em]"
                style={{ color: "var(--ink-soft)" }}
              >
                Storage
              </span>
            </a>
            <p className="m-0 mt-4 max-w-[34ch] text-[14px]" style={{ color: "var(--ink-soft)" }}>
              {t.tagline}
            </p>
          </div>

          {/* Product links */}
          <nav aria-label={t.productTitle}>
            <span className="grotesk text-[12px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink)" }}>
              {t.productTitle}
            </span>
            <ul className="m-0 mt-3.5 flex list-none flex-col gap-2.5 p-0">
              <li>
                <a href="/l" className={linkClass} style={linkStyle}>{t.find}</a>
              </li>
              <li>
                <a href="/business" className={linkClass} style={linkStyle}>{t.business}</a>
              </li>
              <li>
                <a href="/partner" className={linkClass} style={linkStyle}>{t.partner}</a>
              </li>
            </ul>
          </nav>

          {/* Company / contact */}
          <nav aria-label={t.companyTitle}>
            <span className="grotesk text-[12px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink)" }}>
              {t.companyTitle}
            </span>
            <ul className="m-0 mt-3.5 flex list-none flex-col gap-2.5 p-0">
              <li>
                <a href="/legal-data" className={linkClass} style={linkStyle}>{t.legalData}</a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className={linkClass} style={linkStyle}>{COMPANY.email}</a>
              </li>
              <li>
                <a href={COMPANY.phoneHref} className={linkClass} style={linkStyle}>{COMPANY.phone}</a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Legal bar */}
        <div
          className="mt-10 flex flex-col gap-5 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--rule-soft)" }}
        >
          {/* ANPC — Autoritatea Națională pentru Protecția Consumatorilor (SAL). */}
          <a
            href="https://anpc.ro/ce-este-sal/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 rounded-md transition-opacity hover:opacity-80"
            aria-label={t.anpc}
          >
            <img src="/assets/anpc.png" alt={t.anpc} width={128} height={60} className="h-[42px] w-auto" />
          </a>

          <div className="flex flex-col gap-1 sm:items-end">
            <p className="mono m-0 text-[11px] tracking-[0.02em]" style={{ color: "var(--ink-soft)" }}>
              {COMPANY.legal}
            </p>
            <p className="mono m-0 text-[11px] tracking-[0.02em]" style={{ color: "var(--ink-soft)" }}>
              © {year} Haihui Storage · {t.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
