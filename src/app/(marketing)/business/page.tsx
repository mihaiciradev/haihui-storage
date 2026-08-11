import type { Metadata } from "next";
import Header from "../components/Header";

export const metadata: Metadata = {
  title: "Deveniți partener Haihui Storage",
  description:
    "Transformați spațiul nefolosit din magazinul sau pensiunea dvs. într-un venit extra, fără nicio investiție. Păstrați 70% din fiecare bagaj depozitat.",
  alternates: {
    canonical: "/business",
  },
};

const chips = [
  {
    text: "Firmă din România, Timișoara",
    tint: "var(--navy-tint)",
    color: "var(--navy)",
  },
  { text: "Transparență completă", tint: "var(--go-tint)", color: "var(--go)" },
  {
    text: "Zero investiție",
    tint: "var(--brass-tint)",
    color: "var(--brass-deep)",
  },
];

const timeline = [
  {
    title: "Turistul ajunge cu bagajul",
    body: "Rezervă online și vine la dvs. cu ce are: geantă, troler sau bicicletă. Decideți dvs. ce tip de bagaje acceptați și câte, în funcție de spațiul liber.",
  },
  {
    title: "Angajatul scanează și fotografiază",
    body: "Codul QR se scanează din aplicație, se face o poză bagajului ca dovadă, iar el ajunge în spațiul din spate. Sub 30 de secunde, o singură dată.",
  },
  {
    title: "La ridicare, din nou un scan",
    body: "Bagajul se predă înapoi. Din dashboard vedeți în timp real câte bagaje aveți și cât ați acumulat.",
  },
];

const pricing = [
  { type: "Geantă / bagaj de mână", price: "16 lei/zi", cut: "11,20 lei" },
  { type: "Troler / rucsac mare", price: "29 lei/zi", cut: "20,30 lei" },
  { type: "Bicicletă / voluminos", price: "39 lei/zi", cut: "27,30 lei" },
];

const reasons = [
  {
    color: "var(--navy)",
    title: "Trafic în plus",
    body: "Cel puțin două vizite în magazin pentru fiecare bagaj: la predare și la ridicare.",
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
    title: "Venit adițional",
    body: "Pentru dvs. sau pentru angajați, din spațiu care oricum stătea gol.",
    icon: (
      <>
        <circle
          cx="12"
          cy="12"
          r="7.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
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
    title: "Profil Google mai bun",
    body: "„Depozitare bagaje” ca serviciu nou pe Google Maps, cu poze și recenzii.",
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

const checklist = [
  "Suport oricand, prin telefon, WhatsApp si ulterior, prin platformă.",
  "Facturare lunară, cu factură (e-Factura). Nimic pe sub masă.",
  "Dashboard propriu, unde vedeți și modificați activitatea oricând.",
  "Program flexibil. Închideți o zi oricând, dintr-o singură apăsare.",
  "Firmă din România, cu sediul în Timișoara. Vorbiți direct cu noi, nu cu un call-center.",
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

export default function BusinessPage() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-24 h-[400px] w-[400px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--navy-tint), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-28 h-[360px] w-[360px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--brass-tint), transparent 70%)",
        }}
      />

      <Header />

      <main className="relative mx-auto w-full max-w-[880px] flex-1 px-5 py-12 sm:px-8">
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
              Pentru afaceri locale
            </span>
            <h1
              className="grotesk m-0 mt-6 font-extrabold leading-[1.08] tracking-[-0.02em]"
              style={{
                fontSize: "clamp(28px, 4.6vw, 42px)",
                color: "var(--ink)",
              }}
            >
              Spațiul nefolosit din spate poate aduce un venit extra, cu{" "}
              <span style={{ color: "var(--brass-deep)" }}>
                nicio investiție
              </span>
              .
            </h1>
            <p
              className="mt-4 max-w-[54ch]"
              style={{ color: "var(--ink-soft)", fontSize: "15.5px" }}
            >
              Vă aducem călători care au nevoie să lase bagajul câteva ore.
              Scanați un cod, depozitați bagajul și păstrați 70% din fiecare
              rezervare.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {chips.map((chip) => (
                <span
                  key={chip.text}
                  className="inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] font-medium"
                  style={{ background: chip.tint, color: chip.color }}
                >
                  {chip.text}
                </span>
              ))}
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
                  Venit estimativ
                </span>
                <span
                  className="mono rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em]"
                  style={{
                    background: "var(--brass-tint)",
                    color: "var(--brass-deep)",
                  }}
                >
                  Estimare
                </span>
              </div>
              <p
                className="grotesk m-0 mt-3 font-extrabold"
                style={{ fontSize: "32px", color: "var(--ink)" }}
              >
                de la 1.200 lei
              </p>
              <p
                className="mono m-0 mt-1 text-[11px]"
                style={{ color: "var(--ink-soft)" }}
              >
                estimativ, lunar
              </p>
              <div
                className="mt-4 h-px w-full"
                style={{ background: "var(--rule)" }}
              />
              <p
                className="m-0 mt-3 text-[12.5px]"
                style={{ color: "var(--ink-soft)" }}
              >
                Prin transfer bancar, cu factură, automat în fiecare lună.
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
                Cum funcționează
              </h2>
              <p className="m-0 mt-1" style={{ color: "var(--ink-soft)" }}>
                Trei pași, fără aplicații noi de învățat.
              </p>
            </div>
          </div>

          <div
            className="relative mt-8 ml-[18px] border-l-[1.5px] pl-8"
            style={{ borderColor: "var(--rule)" }}
          >
            {timeline.map((item, i) => (
              <div key={item.title} className="relative pb-9 last:pb-0">
                <span
                  className="mono absolute -left-[42px] top-0 flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-bold text-white"
                  style={{ background: "var(--navy)" }}
                >
                  {i + 1}
                </span>
                <b
                  className="grotesk block text-[16px]"
                  style={{ color: "var(--ink)" }}
                >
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
                Cât câștigați
              </h2>
              <p className="m-0 mt-1" style={{ color: "var(--ink-soft)" }}>
                70% din fiecare bagaj depozitat la dvs., indiferent de tip.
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
                      Tip bagaj
                    </th>
                    <th
                      className="grotesk px-4 py-3 text-right text-[11.5px] font-bold uppercase tracking-[0.04em] text-white"
                      style={{ background: "var(--navy)" }}
                    >
                      Turistul plătește
                    </th>
                    <th
                      className="grotesk px-4 py-3 text-right text-[11.5px] font-bold uppercase tracking-[0.04em] text-white"
                      style={{ background: "var(--navy)" }}
                    >
                      Dvs. primiți
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pricing.map((row, i) => (
                    <tr
                      key={row.type}
                      style={{
                        background: i % 2 === 1 ? "#FBF9F4" : "var(--surface)",
                      }}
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
                      Partea dvs. din fiecare rezervare
                    </td>
                    <td
                      className="mono px-4 py-3 text-right text-[15px] font-extrabold"
                      style={{ color: "var(--brass-deep)" }}
                    >
                      70%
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
                style={{
                  borderLeftStyle: "dashed",
                  borderLeftColor: "#CDBF9F",
                }}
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
                Estimare
              </p>
              <p
                className="grotesk m-0 mt-2 font-extrabold leading-none"
                style={{ fontSize: "30px", color: "var(--ink)" }}
              >
                de la 1.200 lei
                <span
                  className="text-[15px] font-medium"
                  style={{ color: "var(--ink-soft)" }}
                >
                  {" "}
                  / lună
                </span>
              </p>
              <p
                className="m-0 mt-2 text-[13px]"
                style={{ color: "var(--ink-soft)" }}
              >
                estimativ, lunar, din spațiu care oricum stătea gol.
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
              De ce merită
            </h2>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {reasons.map((reason, i) => (
              <div
                key={reason.title}
                className="pl-5 sm:pl-6"
                style={{
                  borderLeft: i === 0 ? "none" : "1px solid var(--rule)",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                  style={{ color: reason.color }}
                >
                  {reason.icon}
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
              Ce mai primiți
            </h2>
          </div>

          <ul className="mt-8 grid list-none gap-3.5 p-0 sm:grid-cols-2">
            {checklist.map((item) => (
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
                <span
                  className="text-[14px]"
                  style={{ color: "var(--ink-soft)" }}
                >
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
            Hai să vorbim
          </h2>
          <p
            className="m-0 mt-2 text-[14.5px]"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            Sunați sau scrieți, răspundem la orice întrebare.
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
              www.haihuistorage.ro
            </a>
          </p>
        </section>
      </main>
    </div>
  );
}
