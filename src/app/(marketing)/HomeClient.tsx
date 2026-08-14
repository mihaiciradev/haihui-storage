"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import Header from "./components/Header";

type Lang = "ro" | "en" | "es";

interface Copy {
  htmlLang: string;
  banner: { chip: string; headline: string; sub: string };
  hero: { line1: string; line2: string; sub: string; cta: string };
  steps: { title: string; body: string }[];
  partnerLink: string;
  partnerHref: string;
  legal: string;
}

const COPY: Record<Lang, Copy> = {
  ro: {
    htmlLang: "ro",
    banner: {
      chip: "Site în construcție",
      headline: "Disponibil în curând",
      sub: "Construim platforma Haihui Storage chiar acum. Revino curând, aproape am terminat.",
    },
    hero: {
      line1: "Lasă bagajul.",
      line2: "Te duci haihui prin oraș.",
      sub: "Rezervi online, aduci bagajul la un magazin de încredere și pleci cu mâinile goale.",
      cta: "Caută un loc pentru bagaje",
    },
    steps: [
      { title: "Cauți un magazin aproape", body: "Pe hartă, lângă gară sau în centru, oricând ai nevoie." },
      { title: "Îți lași lucrurile", body: "Scanezi un cod și bagajul e fotografiat pe loc. Durează 20 de secunde." },
      { title: "Îl ridici cum ai selectat", body: "La perioada aleasă când ai rezervat. Fără cozi, fără telefoane." },
    ],
    partnerLink: "Ești o afacere? Devino partener!",
    partnerHref: "/business",
    legal: "Date legale",
  },
  en: {
    htmlLang: "en",
    banner: {
      chip: "Site under construction",
      headline: "Available soon",
      sub: "We're building the Haihui Storage platform right now. Come back soon, we're almost there.",
    },
    hero: {
      line1: "Drop your bag.",
      line2: "Go explore the city.",
      sub: "Book online, leave your bag at a trusted shop, and head off with your hands free.",
      cta: "Find luggage storage",
    },
    steps: [
      { title: "Find a shop nearby", body: "On the map, near the station or downtown, whenever you need it." },
      { title: "Leave your things", body: "You scan a code and the bag is photographed on the spot. Takes 20 seconds." },
      { title: "Pick it up as booked", body: "At the time you chose when booking. No queues, no phone calls." },
    ],
    partnerLink: "Are you a business? Become a partner!",
    partnerHref: "/empresas",
    legal: "Legal notice",
  },
  es: {
    htmlLang: "es",
    banner: {
      chip: "Sitio en construcción",
      headline: "Disponible pronto",
      sub: "Estamos construyendo la plataforma Haihui Storage ahora mismo. Vuelve pronto, ya casi está.",
    },
    hero: {
      line1: "Deja tu equipaje.",
      line2: "Vete a descubrir la ciudad.",
      sub: "Reservas online, dejas tu equipaje en una tienda de confianza y te vas con las manos libres.",
      cta: "Encuentra dónde dejar tu equipaje",
    },
    steps: [
      { title: "Busca una tienda cerca", body: "En el mapa, junto a la estación o en el centro, cuando lo necesites." },
      { title: "Dejas tus cosas", body: "Escaneas un código y se fotografía el equipaje al momento. Tarda 20 segundos." },
      { title: "Lo recoges como reservaste", body: "En el horario que elegiste al reservar. Sin colas, sin llamadas." },
    ],
    partnerLink: "¿Tienes un negocio? ¡Hazte socio!",
    partnerHref: "/empresas",
    legal: "Aviso legal",
  },
};

// Language-neutral visuals, matched by index to steps
const STEP_META: { color: string; icon: ReactNode }[] = [
  {
    color: "var(--navy)",
    icon: (
      <>
        <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  {
    color: "var(--brass-deep)",
    icon: (
      <>
        <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="4.5" y="7" width="15" height="12" rx="2.4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9.5 10v6M14.5 10v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
  {
    color: "var(--go)",
    icon: <path d="M20 7 9 18l-5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
  },
];

const LANGS: Lang[] = ["ro", "en", "es"];
const STORAGE_KEY = "haihui-home-lang";

function LangToggle({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center gap-1 rounded-full p-1"
      style={{ background: "var(--tag)", border: "1px solid var(--rule)" }}
    >
      {LANGS.map((l) => {
        const active = lang === l;
        return (
          <button
            key={l}
            type="button"
            onClick={() => onChange(l)}
            aria-pressed={active}
            className="mono rounded-full px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] transition-colors"
            style={active ? { background: "var(--navy)", color: "#fff" } : { background: "transparent", color: "var(--ink-soft)" }}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}

export default function HomeClient() {
  const [lang, setLang] = useState<Lang>("ro");

  // After mount: restore the saved choice or fall back to the browser language.
  // Kept out of the first render so SSR and hydration both show RO.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ro" || saved === "en" || saved === "es") {
      setLang(saved);
      return;
    }
    const nav = navigator.language?.toLowerCase() ?? "";
    if (nav.startsWith("es")) setLang("es");
    else if (nav.startsWith("en")) setLang("en");
  }, []);

  function choose(next: Lang) {
    setLang(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  const t = COPY[lang];

  return (
    <div lang={t.htmlLang} className="relative flex flex-1 flex-col overflow-hidden">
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

      <div className="absolute right-5 top-5 z-20 sm:right-8 sm:top-6">
        <LangToggle lang={lang} onChange={choose} />
      </div>

      <Header />

      <main className="relative mx-auto flex w-full max-w-[900px] flex-1 flex-col items-center justify-center gap-14 px-5 py-12 sm:px-8">
        {/* Under-construction banner */}
        <div
          className="w-full overflow-hidden rounded-3xl px-6 py-10 text-center sm:px-12 sm:py-14"
          style={{ background: "var(--navy)", boxShadow: "var(--shadow)" }}
        >
          <span
            className="mono inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em]"
            style={{ background: "rgba(255,255,255,0.12)", color: "var(--brass)" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M20.5 4.5a4 4 0 0 1-5.2 5.2l-7.6 7.6a2 2 0 0 1-2.8-2.8l7.6-7.6a4 4 0 0 1 5.2-5.2l-2.4 2.4 1.2 2.8 2.8 1.2 2.4-2.4Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
            {t.banner.chip}
          </span>
          <p
            className="grotesk m-0 mt-5 font-extrabold leading-[1.0] tracking-[-0.02em] text-white"
            style={{ fontSize: "clamp(40px, 8.5vw, 78px)" }}
          >
            {t.banner.headline}
          </p>
          <p
            className="m-0 mx-auto mt-4 max-w-[46ch]"
            style={{ fontSize: "clamp(15px, 2.4vw, 19px)", color: "rgba(255,255,255,0.82)" }}
          >
            {t.banner.sub}
          </p>
        </div>

        <div className="max-w-[600px] text-center">
          <h1
            className="grotesk m-0 font-extrabold leading-[1.03] tracking-[-0.02em]"
            style={{ fontSize: "clamp(34px, 5.6vw, 54px)", color: "var(--ink)" }}
          >
            {t.hero.line1}
            <br />
            {t.hero.line2}
          </h1>
          <p
            className="m-0 mt-5"
            style={{ fontSize: "clamp(15px, 2.2vw, 18.5px)", color: "var(--ink-soft)" }}
          >
            {t.hero.sub}
          </p>
          <Link
            href="/l"
            className="grotesk mt-7 inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-[16px] font-bold text-white transition-transform hover:-translate-y-0.5"
            style={{ background: "var(--navy)", boxShadow: "var(--shadow)" }}
          >
            {t.hero.cta}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className="grid w-full gap-4 sm:grid-cols-3">
          {t.steps.map((step, i) => (
            <div
              key={step.title}
              className="flex flex-col gap-3 rounded-2xl border-[1.5px] p-5"
              style={{ background: "var(--surface)", borderColor: "var(--rule)", boxShadow: "var(--shadow)" }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 flex-none items-center justify-center rounded-xl"
                  style={{ background: STEP_META[i].color }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden style={{ color: "#fff" }}>
                    {STEP_META[i].icon}
                  </svg>
                </span>
                <span className="mono text-[11px] font-bold tracking-[0.1em]" style={{ color: STEP_META[i].color }}>
                  {`0${i + 1}`}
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

      <footer className="relative flex flex-col items-center gap-3 px-5 pb-8 pt-4 text-center sm:px-8">
        <Link
          href={t.partnerHref}
          className="mono flex items-center gap-1.5 text-[12px] font-medium tracking-[0.02em] underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--ink)]"
          style={{ color: "var(--ink-soft)" }}
        >
          {t.partnerLink}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>

        <div className="flex flex-col items-center gap-1.5" style={{ color: "var(--ink-soft)" }}>
          <p className="mono m-0 max-w-[90vw] text-[11px] tracking-[0.02em]">
            WEBBINGHUB S.R.L. · CUI RO49317150 · Reg. Com. J2023004928352
          </p>
          <p className="mono m-0 text-[11px] tracking-[0.02em]">
            <a
              href="mailto:support@webbinghub.io"
              className="underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--ink)]"
            >
              support@webbinghub.io
            </a>
            {" · "}
            <a
              href="tel:+40736394784"
              className="underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--ink)]"
            >
              +40 736 394 784
            </a>
          </p>
          <Link
            href="/legal-data"
            className="mono text-[11px] font-medium tracking-[0.02em] underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--ink)]"
          >
            {t.legal}
          </Link>
        </div>
      </footer>
    </div>
  );
}
