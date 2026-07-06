import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Haihui Storage — Luggage storage in your city",
  description:
    "Drop your bags at a trusted local shop near you — book online, scan a QR, go explore. Own a shop? Turn empty space into monthly income.",
};

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--brass-tint), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-28 h-[380px] w-[380px] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--navy-tint), transparent 70%)" }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-[8%] top-[18%] hidden h-16 w-16 rounded-full border-2 border-dashed sm:block"
        style={{ borderColor: "var(--brass)", opacity: 0.35 }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-[10%] bottom-[14%] hidden h-10 w-10 rounded-full border-2 border-dashed sm:block"
        style={{ borderColor: "var(--navy)", opacity: 0.3 }}
      />

      <header className="relative flex items-center gap-2.5 px-5 pt-6 sm:px-8">
        <img src="/assets/haihui-logo-color.svg" alt="" width={26} height={33} />
        <span className="grotesk text-[15px] font-bold tracking-[-0.01em]" style={{ color: "var(--ink)" }}>
          Hai<span style={{ color: "var(--brass-deep)" }}>Hui</span>
        </span>
        <span
          className="mono text-[10px] font-medium uppercase tracking-[0.24em]"
          style={{ color: "var(--ink-soft)" }}
        >
          Storage
        </span>
      </header>

      <main className="relative flex flex-1 flex-col items-center justify-center gap-10 px-5 py-12 sm:gap-12 sm:px-8">
        <div className="max-w-[560px] text-center">
          <span
            className="mono inline-block rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em]"
            style={{ background: "var(--brass-tint)", color: "var(--brass-deep)" }}
          >
            Two sides, one platform
          </span>
          <h1
            className="grotesk m-0 mt-5 font-extrabold leading-[1.04] tracking-[-0.02em]"
            style={{ fontSize: "clamp(30px, 5.4vw, 46px)", color: "var(--ink)" }}
          >
            Leave your bags.
            <br />
            Go explore.
          </h1>
          <p
            className="m-0 mt-4"
            style={{ fontSize: "clamp(15px, 2.2vw, 18px)", color: "var(--ink-soft)" }}
          >
            Trusted local shops near stations and city centers hold your
            luggage while you don&rsquo;t.
          </p>
        </div>

        <div className="grid w-full max-w-[720px] gap-4 sm:grid-cols-2">
          <Link
            href="/travelers"
            className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border-[1.5px] p-6 transition-all duration-150 hover:-translate-y-1 hover:shadow-lg sm:p-7"
            style={{
              background: "linear-gradient(160deg, var(--navy-tint) 0%, var(--surface) 55%)",
              borderColor: "var(--rule)",
              boxShadow: "var(--shadow)",
            }}
          >
            <span
              className="flex h-12 w-12 items-center justify-center rounded-xl"
              style={{ background: "var(--navy)" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden style={{ color: "#fff" }}>
                <path
                  d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <rect x="4.5" y="7" width="15" height="12" rx="2.4" stroke="currentColor" strokeWidth="1.6" />
                <path d="M9.5 10v6M14.5 10v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
            <div>
              <h2 className="grotesk m-0 text-[18px] font-bold" style={{ color: "var(--ink)" }}>
                Traveling with luggage
              </h2>
              <p className="m-0 mt-1.5 text-[14.5px]" style={{ color: "var(--ink-soft)" }}>
                Find a shop near you and drop your bags for a few hours or a day.
              </p>
            </div>
            <span
              className="mono mt-1 flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] transition-transform group-hover:translate-x-0.5"
              style={{ color: "var(--navy)" }}
            >
              Find storage
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>

          <Link
            href="/business"
            className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border-[1.5px] p-6 transition-all duration-150 hover:-translate-y-1 hover:shadow-lg sm:p-7"
            style={{
              background: "linear-gradient(160deg, var(--brass-tint) 0%, var(--surface) 55%)",
              borderColor: "var(--rule)",
              boxShadow: "var(--shadow)",
            }}
          >
            <span
              className="flex h-12 w-12 items-center justify-center rounded-xl"
              style={{ background: "var(--brass-deep)" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden style={{ color: "#fff" }}>
                <path d="M4.5 9.5 5.4 5h13.2l.9 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path
                  d="M4.5 9.5a2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M6 9.5V19h12V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M10 19v-4.5h4V19" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <h2 className="grotesk m-0 text-[18px] font-bold" style={{ color: "var(--ink)" }}>
                Own a shop or hostel
              </h2>
              <p className="m-0 mt-1.5 text-[14.5px]" style={{ color: "var(--ink-soft)" }}>
                Turn empty space into monthly income. Zero investment.
              </p>
            </div>
            <span
              className="mono mt-1 flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] transition-transform group-hover:translate-x-0.5"
              style={{ color: "var(--brass-deep)" }}
            >
              Become a partner
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        </div>
      </main>

      <footer className="relative flex justify-center px-5 pb-8 sm:px-8">
        <span
          className="mono rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.18em]"
          style={{ background: "var(--tag)", color: "var(--brass-deep)", border: "1px solid var(--rule)" }}
        >
          Coming soon · Brașov · București · Timișoara
        </span>
      </footer>
    </div>
  );
}
