import type { Metadata } from "next";
import Link from "next/link";
import Header from "./components/Header";

export const metadata: Metadata = {
  title: "Haihui Storage · lasă bagajul, du-te haihui",
  description:
    "Cauți un magazin de încredere, îți lași lucrurile și te duci haihui prin oraș. În curând în România.",
};

const steps = [
  {
    n: "01",
    color: "var(--navy)",
    title: "Cauți un magazin aproape",
    body: "Pe hartă, lângă gară sau în centru, oricând ai nevoie.",
    icon: (
      <>
        <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  {
    n: "02",
    color: "var(--brass-deep)",
    title: "Îți lași lucrurile",
    body: "Scanezi un cod și bagajul e fotografiat pe loc. Durează 20 de secunde.",
    icon: (
      <>
        <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="4.5" y="7" width="15" height="12" rx="2.4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9.5 10v6M14.5 10v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
  {
    n: "03",
    color: "var(--go)",
    title: "Îl ridici cum ai selectat",
    body: "La perioada aleasă când ai rezervat. Fără cozi, fără telefoane.",
    icon: (
      <>
        <path d="M20 7 9 18l-5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
];

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-28 -top-28 h-[440px] w-[440px] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--brass-tint), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-44 -left-32 h-[400px] w-[400px] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--navy-tint), transparent 70%)" }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-[6%] bottom-[18%] hidden h-10 w-10 rounded-full border-2 border-dashed sm:block"
        style={{ borderColor: "var(--go)", opacity: 0.3 }}
      />

      <Header />

      <main className="relative mx-auto flex w-full max-w-[900px] flex-1 flex-col items-center justify-center gap-14 px-5 py-12 sm:px-8">
        <div className="max-w-[600px] text-center">
          <span
            className="mono inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-bold uppercase tracking-[0.2em]"
            style={{ background: "var(--brass-tint)", color: "var(--brass-deep)" }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: "var(--brass-deep)" }} />
            În curând
          </span>
          <h1
            className="grotesk m-0 mt-6 font-extrabold leading-[1.03] tracking-[-0.02em]"
            style={{ fontSize: "clamp(34px, 5.6vw, 54px)", color: "var(--ink)" }}
          >
            Lasă bagajul.
            <br />
            Te duci haihui prin oraș.
          </h1>
          <p
            className="m-0 mt-5"
            style={{ fontSize: "clamp(15px, 2.2vw, 18.5px)", color: "var(--ink-soft)" }}
          >
            Rezervi online, aduci bagajul la un magazin de încredere și pleci
            cu mâinile goale.
          </p>
        </div>

        <div className="grid w-full gap-4 sm:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.n}
              className="flex flex-col gap-3 rounded-2xl border-[1.5px] p-5"
              style={{ background: "var(--surface)", borderColor: "var(--rule)", boxShadow: "var(--shadow)" }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 flex-none items-center justify-center rounded-xl"
                  style={{ background: step.color }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden style={{ color: "#fff" }}>
                    {step.icon}
                  </svg>
                </span>
                <span className="mono text-[11px] font-bold tracking-[0.1em]" style={{ color: step.color }}>
                  {step.n}
                </span>
              </div>
              <div>
                <b className="grotesk block text-[15.5px]" style={{ color: "var(--ink)" }}>
                  {step.title}
                </b>
                <p className="m-0 mt-1 text-[13.5px]" style={{ color: "var(--ink-soft)" }}>
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="relative flex justify-center px-5 pb-8 sm:px-8">
        <Link
          href="/business"
          className="mono flex items-center gap-1.5 text-[12px] font-medium tracking-[0.02em] underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--ink)]"
          style={{ color: "var(--ink-soft)" }}
        >
          Ești o afacere? Devino partener!
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </footer>
    </div>
  );
}
