"use client";

import { useEffect, useState, type ReactNode } from "react";
import Header from "../components/Header";

type Lang = "es" | "en";

interface Copy {
  htmlLang: string;
  toggle: { groupLabel: string; es: string; en: string };
  hero: {
    eyebrow: string;
    titlePre: string;
    titleAccent: string;
    titlePost: string;
    sub: string;
    chips: string[];
  };
  incomeCard: {
    label: string;
    badge: string;
    amount: string;
    per: string;
    note: string;
  };
  s1: { title: string; sub: string; steps: { title: string; body: string }[] };
  s2: {
    title: string;
    sub: string;
    head: [string, string, string];
    rows: { type: string; price: string; cut: string }[];
    totalLabel: string;
    totalValue: string;
    estBadge: string;
    estAmount: string;
    estPer: string;
    estNote: string;
  };
  s3: { title: string; reasons: { title: string; body: string }[] };
  s4: { title: string; items: string[] };
  cta: { title: string; sub: string; site: string };
}

const COPY: Record<Lang, Copy> = {
  es: {
    htmlLang: "es",
    toggle: { groupLabel: "Idioma", es: "Español", en: "Inglés" },
    hero: {
      eyebrow: "Para negocios locales",
      titlePre:
        "El espacio sin usar de tu trastienda puede generar ingresos extra, con ",
      titleAccent: "cero inversión",
      titlePost: ".",
      sub: "Te traemos viajeros que necesitan dejar su equipaje unas horas. Escaneas un código, guardas la maleta y te quedas con el 40% de cada reserva.",
      chips: [
        "Empresa registrada en Rumanía, Timișoara",
        "Transparencia total",
        "Cero inversión",
      ],
    },
    incomeCard: {
      label: "Ingreso estimado",
      badge: "Estimación",
      amount: "desde 700 lei",
      per: "estimado, al mes",
      note: "Por transferencia bancaria, con factura, automáticamente cada mes.",
    },
    s1: {
      title: "Cómo funciona",
      sub: "Tres pasos, sin nuevas apps que aprender.",
      steps: [
        {
          title: "El viajero llega con su equipaje",
          body: "Reserva online y viene con lo que tenga: bolsa, maleta o bicicleta. Tú decides qué tipo de equipaje aceptas y cuánto, según el espacio libre.",
        },
        {
          title: "Tu empleado escanea y fotografía",
          body: "Se escanea el código QR desde la app, se hace una foto del equipaje como prueba y va a la trastienda. Menos de 30 segundos, una sola vez.",
        },
        {
          title: "En la recogida, otro escaneo",
          body: "El equipaje se devuelve. Desde el panel ves en tiempo real cuántas maletas tienes y cuánto has acumulado.",
        },
      ],
    },
    s2: {
      title: "Cuánto ganas",
      sub: "40% de cada maleta guardada contigo, sea del tipo que sea.",
      head: ["Tipo de equipaje", "El viajero paga", "Tú recibes"],
      rows: [
        { type: "Bolsa / equipaje de mano", price: "16 lei/día", cut: "6,40 lei" },
        { type: "Maleta / mochila grande", price: "29 lei/día", cut: "11,60 lei" },
        { type: "Bicicleta / voluminoso", price: "39 lei/día", cut: "15,60 lei" },
      ],
      totalLabel: "Tu parte de cada reserva",
      totalValue: "40%",
      estBadge: "Estimación",
      estAmount: "desde 700 lei",
      estPer: " / mes",
      estNote: "estimado, al mes, de un espacio que igual estaba vacío.",
    },
    s3: {
      title: "Por qué merece la pena",
      reasons: [
        {
          title: "Más clientes en tienda",
          body: "Al menos dos visitas por cada maleta: en la entrega y en la recogida.",
        },
        {
          title: "Ingreso adicional",
          body: "Para ti o para tus empleados, de un espacio que igual estaba vacío.",
        },
        {
          title: "Mejor perfil en Google",
          body: "«Consigna de equipaje» como nuevo servicio en Google Maps, con fotos y reseñas.",
        },
      ],
    },
    s4: {
      title: "Qué más incluye",
      items: [
        "Soporte cuando lo necesites: por teléfono, WhatsApp y, más adelante, desde la plataforma.",
        "Facturación mensual, con factura (e-Factura). Nada por debajo de la mesa.",
        "Tu propio panel, donde ves y ajustas la actividad cuando quieras.",
        "Horario flexible. Cierra un día cuando quieras, con un solo toque.",
        "Empresa rumana, con sede en Timișoara. Hablas directamente con nosotros, no con un call center.",
      ],
    },
    cta: {
      title: "Hablemos",
      sub: "Llámanos o escríbenos; respondemos cualquier pregunta.",
      site: "www.haihuistorage.ro",
    },
  },
  en: {
    htmlLang: "en",
    toggle: { groupLabel: "Language", es: "Spanish", en: "English" },
    hero: {
      eyebrow: "For local businesses",
      titlePre:
        "The unused space in your back room can turn into extra income, with ",
      titleAccent: "zero investment",
      titlePost: ".",
      sub: "We bring you travelers who need to drop off their luggage for a few hours. You scan a code, store the bag, and keep 40% of every booking.",
      chips: [
        "Registered company in Romania, Timișoara",
        "Full transparency",
        "Zero investment",
      ],
    },
    incomeCard: {
      label: "Estimated income",
      badge: "Estimate",
      amount: "from 700 lei",
      per: "estimated, monthly",
      note: "By bank transfer, with an invoice, automatically every month.",
    },
    s1: {
      title: "How it works",
      sub: "Three steps, no new apps to learn.",
      steps: [
        {
          title: "The traveler arrives with their luggage",
          body: "They book online and come with whatever they have: a bag, a suitcase or a bike. You decide which types of luggage you accept and how many, based on your free space.",
        },
        {
          title: "Your staff scans and photographs it",
          body: "The QR code is scanned in the app, a photo of the bag is taken as proof, and it goes to the back room. Under 30 seconds, just once.",
        },
        {
          title: "At pickup, another scan",
          body: "The bag is handed back. From your dashboard you see in real time how many bags you're holding and how much you've earned.",
        },
      ],
    },
    s2: {
      title: "How much you earn",
      sub: "40% of every bag stored with you, whatever the type.",
      head: ["Bag type", "Traveler pays", "You receive"],
      rows: [
        { type: "Bag / hand luggage", price: "16 lei/day", cut: "6.40 lei" },
        { type: "Suitcase / large backpack", price: "29 lei/day", cut: "11.60 lei" },
        { type: "Bike / bulky item", price: "39 lei/day", cut: "15.60 lei" },
      ],
      totalLabel: "Your share of every booking",
      totalValue: "40%",
      estBadge: "Estimate",
      estAmount: "from 700 lei",
      estPer: " / month",
      estNote: "estimated, monthly, from space that was sitting empty anyway.",
    },
    s3: {
      title: "Why it's worth it",
      reasons: [
        {
          title: "Extra foot traffic",
          body: "At least two store visits per bag: at drop-off and at pickup.",
        },
        {
          title: "Additional income",
          body: "For you or your staff, from space that was sitting empty anyway.",
        },
        {
          title: "A stronger Google profile",
          body: "“Luggage storage” as a new service on Google Maps, with photos and reviews.",
        },
      ],
    },
    s4: {
      title: "What else you get",
      items: [
        "Support whenever you need it: by phone, WhatsApp and, later, in the platform.",
        "Monthly billing, with a proper invoice (e-Factura). Nothing under the table.",
        "Your own dashboard, where you view and adjust activity anytime.",
        "Flexible schedule. Close for a day whenever you want, in a single tap.",
        "A Romanian company based in Timișoara. You talk to us directly, not a call center.",
      ],
    },
    cta: {
      title: "Let's talk",
      sub: "Call or message us; we'll answer any question.",
      site: "www.haihuistorage.ro",
    },
  },
};

// Language-neutral visuals, matched by index to s3.reasons
const REASON_META: { color: string; icon: ReactNode }[] = [
  {
    color: "var(--navy)",
    icon: (
      <path
        d="M4.5 9.5 5.4 5h13.2l.9 4.5M6 9.5V19h12V9.5M10 19v-4.5h4V19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  {
    color: "var(--brass-deep)",
    icon: (
      <>
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 8v8M9.5 10a2 2 0 0 1 2-1.6h1a2 2 0 0 1 0 4h-1a2 2 0 0 0 0 4h1a2 2 0 0 0 2-1.6"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    color: "var(--go)",
    icon: (
      <>
        <path
          d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="m9.3 10.1 1.7 1.7 3.4-3.6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
];

function SectionMark({ n }: { n: string }) {
  return (
    <span
      className="mono relative mt-1 flex h-9 w-9 flex-none items-center justify-center rounded-lg text-[13px] font-bold"
      style={{
        background: "var(--brass-tint)",
        color: "var(--brass-deep)",
        border: "1px solid #E6CF9E",
      }}
    >
      {n}
      <span
        aria-hidden
        className="absolute right-1.5 top-1.5 h-[5px] w-[5px] rounded-full"
        style={{ background: "#C9A861" }}
      />
    </span>
  );
}

function LangToggle({
  lang,
  onChange,
  copy,
}: {
  lang: Lang;
  onChange: (l: Lang) => void;
  copy: Copy["toggle"];
}) {
  return (
    <div
      role="group"
      aria-label={copy.groupLabel}
      className="inline-flex items-center gap-1 rounded-full p-1"
      style={{ background: "var(--tag)", border: "1px solid var(--rule)" }}
    >
      {(["es", "en"] as const).map((l) => {
        const active = lang === l;
        return (
          <button
            key={l}
            type="button"
            onClick={() => onChange(l)}
            aria-pressed={active}
            title={copy[l]}
            className="mono rounded-full px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] transition-colors"
            style={
              active
                ? { background: "var(--navy)", color: "#fff" }
                : { background: "transparent", color: "var(--ink-soft)" }
            }
          >
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}

const STORAGE_KEY = "haihui-empresas-lang";

export default function EmpresasClient() {
  const [lang, setLang] = useState<Lang>("es");

  // After mount, restore the saved choice or fall back to the browser language.
  // Kept out of the initial render so SSR and first client render both show ES.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "es" || saved === "en") {
      setLang(saved);
    } else if (navigator.language?.toLowerCase().startsWith("en")) {
      setLang("en");
    }
  }, []);

  function choose(next: Lang) {
    setLang(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  const t = COPY[lang];

  return (
    <div
      lang={t.htmlLang}
      className="relative flex flex-1 flex-col overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-24 h-[400px] w-[400px] rounded-full opacity-70 blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--navy-tint), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-28 h-[360px] w-[360px] rounded-full opacity-70 blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--brass-tint), transparent 70%)",
        }}
      />

      <Header />

      <main className="relative mx-auto w-full max-w-[880px] flex-1 px-5 py-12 sm:px-8">
        <div className="mb-8 flex justify-end">
          <LangToggle lang={lang} onChange={choose} copy={t.toggle} />
        </div>

        {/* Hero */}
        <section className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-8">
          <div>
            <span
              className="mono inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[12px] font-bold uppercase tracking-[0.18em]"
              style={{ background: "var(--navy-tint)", color: "var(--navy)" }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: "var(--navy)" }}
              />
              {t.hero.eyebrow}
            </span>
            <h1
              className="grotesk m-0 mt-6 font-extrabold leading-[1.08] tracking-[-0.02em]"
              style={{ fontSize: "clamp(28px, 4.6vw, 42px)", color: "var(--ink)" }}
            >
              {t.hero.titlePre}
              <span style={{ color: "var(--brass-deep)" }}>
                {t.hero.titleAccent}
              </span>
              {t.hero.titlePost}
            </h1>
            <p
              className="mt-4 max-w-[54ch]"
              style={{ color: "var(--ink-soft)", fontSize: "15.5px" }}
            >
              {t.hero.sub}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {t.hero.chips.map((chip, i) => {
                const styles = [
                  { background: "var(--navy-tint)", color: "var(--navy)" },
                  { background: "var(--go-tint)", color: "var(--go)" },
                  { background: "var(--brass-tint)", color: "var(--brass-deep)" },
                ];
                return (
                  <span
                    key={chip}
                    className="inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] font-medium"
                    style={styles[i % styles.length]}
                  >
                    {chip}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div
              aria-hidden
              className="absolute -right-4 top-5 h-full w-full rounded-2xl border-[1.5px] opacity-60"
              style={{
                background: "var(--go-tint)",
                borderColor: "var(--rule)",
                transform: "rotate(4deg)",
              }}
            />
            <div
              className="relative overflow-hidden rounded-2xl border-[1.5px] p-5"
              style={{
                background: "var(--surface)",
                borderColor: "var(--rule)",
                boxShadow: "var(--shadow)",
                transform: "rotate(-3deg)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="mono text-[10px] font-bold uppercase tracking-[0.14em]"
                  style={{ color: "var(--brass-deep)" }}
                >
                  {t.incomeCard.label}
                </span>
                <span
                  className="mono rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em]"
                  style={{
                    background: "var(--brass-tint)",
                    color: "var(--brass-deep)",
                  }}
                >
                  {t.incomeCard.badge}
                </span>
              </div>
              <p
                className="grotesk m-0 mt-3 font-extrabold"
                style={{ fontSize: "32px", color: "var(--ink)" }}
              >
                {t.incomeCard.amount}
              </p>
              <p
                className="mono m-0 mt-1 text-[11px]"
                style={{ color: "var(--ink-soft)" }}
              >
                {t.incomeCard.per}
              </p>
              <div className="mt-4 h-px w-full" style={{ background: "var(--rule)" }} />
              <p
                className="m-0 mt-3 text-[12.5px]"
                style={{ color: "var(--ink-soft)" }}
              >
                {t.incomeCard.note}
              </p>
            </div>
          </div>
        </section>

        {/* 01 - how it works */}
        <section className="mt-20">
          <div className="flex items-start gap-4">
            <SectionMark n="01" />
            <div>
              <h2
                className="grotesk m-0 text-[24px] font-extrabold"
                style={{ color: "var(--ink)" }}
              >
                {t.s1.title}
              </h2>
              <p className="m-0 mt-1" style={{ color: "var(--ink-soft)" }}>
                {t.s1.sub}
              </p>
            </div>
          </div>

          <div
            className="relative mt-8 ml-[18px] border-l-[1.5px] pl-8"
            style={{ borderColor: "var(--rule)" }}
          >
            {t.s1.steps.map((item, i) => (
              <div key={item.title} className="relative pb-9 last:pb-0">
                <span
                  className="mono absolute -left-[42px] top-0 flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-bold text-white"
                  style={{ background: "var(--navy)" }}
                >
                  {i + 1}
                </span>
                <b className="grotesk block text-[16px]" style={{ color: "var(--ink)" }}>
                  {item.title}
                </b>
                <p
                  className="m-0 mt-1.5 max-w-[56ch] text-[14.5px]"
                  style={{ color: "var(--ink-soft)" }}
                >
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 02 - earnings */}
        <section className="mt-20">
          <div className="flex items-start gap-4">
            <SectionMark n="02" />
            <div>
              <h2
                className="grotesk m-0 text-[24px] font-extrabold"
                style={{ color: "var(--ink)" }}
              >
                {t.s2.title}
              </h2>
              <p className="m-0 mt-1" style={{ color: "var(--ink-soft)" }}>
                {t.s2.sub}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <div
              className="overflow-hidden rounded-2xl border-[1.5px]"
              style={{ borderColor: "var(--rule)", boxShadow: "var(--shadow)" }}
            >
              <table className="w-full border-collapse text-[14px]">
                <thead>
                  <tr>
                    <th
                      className="grotesk px-4 py-3 text-left text-[11.5px] font-bold uppercase tracking-[0.04em] text-white"
                      style={{ background: "var(--navy)" }}
                    >
                      {t.s2.head[0]}
                    </th>
                    <th
                      className="grotesk px-4 py-3 text-right text-[11.5px] font-bold uppercase tracking-[0.04em] text-white"
                      style={{ background: "var(--navy)" }}
                    >
                      {t.s2.head[1]}
                    </th>
                    <th
                      className="grotesk px-4 py-3 text-right text-[11.5px] font-bold uppercase tracking-[0.04em] text-white"
                      style={{ background: "var(--navy)" }}
                    >
                      {t.s2.head[2]}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {t.s2.rows.map((row, i) => (
                    <tr
                      key={row.type}
                      style={{ background: i % 2 === 1 ? "#FBF9F4" : "var(--surface)" }}
                    >
                      <td
                        className="px-4 py-3"
                        style={{
                          color: "var(--ink)",
                          borderBottom: "1px solid var(--rule-soft)",
                        }}
                      >
                        {row.type}
                      </td>
                      <td
                        className="mono px-4 py-3 text-right"
                        style={{
                          color: "var(--ink-soft)",
                          borderBottom: "1px solid var(--rule-soft)",
                        }}
                      >
                        {row.price}
                      </td>
                      <td
                        className="mono px-4 py-3 text-right font-bold"
                        style={{
                          color: "var(--navy)",
                          borderBottom: "1px solid var(--rule-soft)",
                        }}
                      >
                        {row.cut}
                      </td>
                    </tr>
                  ))}
                  <tr style={{ background: "var(--brass-tint)" }}>
                    <td
                      colSpan={2}
                      className="grotesk px-4 py-3 font-bold"
                      style={{ color: "var(--ink)" }}
                    >
                      {t.s2.totalLabel}
                    </td>
                    <td
                      className="mono px-4 py-3 text-right text-[15px] font-extrabold"
                      style={{ color: "var(--brass-deep)" }}
                    >
                      {t.s2.totalValue}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div
              className="relative overflow-hidden rounded-2xl border-[1.5px] py-6 pl-9 pr-6"
              style={{
                background: "var(--tag)",
                borderColor: "var(--rule)",
                boxShadow: "var(--shadow)",
              }}
            >
              <span
                aria-hidden
                className="absolute bottom-0 top-0 left-[22px] w-0 border-l-2"
                style={{ borderLeftStyle: "dashed", borderLeftColor: "#CDBF9F" }}
              />
              <span
                aria-hidden
                className="absolute left-[15px] top-6 h-3 w-3 rounded-full border-[1.5px]"
                style={{ background: "var(--paper)", borderColor: "#BCAD89" }}
              />
              <p
                className="mono m-0 text-[11px] font-bold uppercase tracking-[0.16em]"
                style={{ color: "var(--brass-deep)" }}
              >
                {t.s2.estBadge}
              </p>
              <p
                className="grotesk m-0 mt-2 font-extrabold leading-none"
                style={{ fontSize: "30px", color: "var(--ink)" }}
              >
                {t.s2.estAmount}
                <span
                  className="text-[15px] font-medium"
                  style={{ color: "var(--ink-soft)" }}
                >
                  {t.s2.estPer}
                </span>
              </p>
              <p className="m-0 mt-2 text-[13px]" style={{ color: "var(--ink-soft)" }}>
                {t.s2.estNote}
              </p>
            </div>
          </div>
        </section>

        {/* 03 - why */}
        <section className="mt-20">
          <div className="flex items-start gap-4">
            <SectionMark n="03" />
            <h2
              className="grotesk m-0 text-[24px] font-extrabold"
              style={{ color: "var(--ink)" }}
            >
              {t.s3.title}
            </h2>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {t.s3.reasons.map((reason, i) => (
              <div
                key={reason.title}
                className="pl-5 sm:pl-6"
                style={{ borderLeft: i === 0 ? "none" : "1px solid var(--rule)" }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                  style={{ color: REASON_META[i].color }}
                >
                  {REASON_META[i].icon}
                </svg>
                <b
                  className="grotesk mt-3 block text-[15px]"
                  style={{ color: "var(--ink)" }}
                >
                  {reason.title}
                </b>
                <p
                  className="m-0 mt-1.5 text-[13.5px]"
                  style={{ color: "var(--ink-soft)" }}
                >
                  {reason.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 04 - terms */}
        <section className="mt-20">
          <div className="flex items-start gap-4">
            <SectionMark n="04" />
            <h2
              className="grotesk m-0 text-[24px] font-extrabold"
              style={{ color: "var(--ink)" }}
            >
              {t.s4.title}
            </h2>
          </div>

          <ul className="mt-8 grid list-none gap-3.5 p-0 sm:grid-cols-2">
            {t.s4.items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                  className="mt-0.5 flex-none"
                  style={{ color: "var(--go)" }}
                >
                  <path
                    d="M20 7 9 18l-5-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[14px]" style={{ color: "var(--ink-soft)" }}>
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section
          className="mt-20 rounded-2xl px-6 py-9 text-center sm:px-10"
          style={{ background: "var(--navy)" }}
        >
          <h2 className="grotesk m-0 text-[24px] font-extrabold text-white">
            {t.cta.title}
          </h2>
          <p
            className="m-0 mt-2 text-[14.5px]"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            {t.cta.sub}
          </p>
          <a
            href="tel:+40736394784"
            className="mono mt-5 inline-block rounded-xl px-7 py-3.5 font-bold tracking-[0.01em]"
            style={{
              background: "var(--brass)",
              color: "var(--navy-deep)",
              fontSize: "clamp(19px, 3vw, 22px)",
            }}
          >
            +40 736 394 784
          </a>
          <p className="m-0 mt-4 text-[13px]">
            <a
              href="https://www.haihuistorage.ro"
              style={{ color: "rgba(255,255,255,0.75)" }}
            >
              {t.cta.site}
            </a>
          </p>
        </section>
      </main>
    </div>
  );
}
