import type { Metadata } from "next";
import Header from "../components/Header";

export const metadata: Metadata = {
  title: "Date legale",
  description:
    "Datele legale ale Haihui Storage, marcă operată de WEBBINGHUB S.R.L.",
};

const rows: { label: string; value: string; href?: string }[] = [
  { label: "Societate", value: "WEBBINGHUB S.R.L." },
  { label: "Cod de identificare", value: "RO49317150" },
  { label: "Registrul comerțului", value: "J2023004928352" },
  { label: "Sediu social", value: "Str. Gheorghe Lazăr, nr. 34, Timișoara" },
  { label: "E-mail", value: "support@webbinghub.io", href: "mailto:support@webbinghub.io" },
  { label: "Telefon", value: "+40 736 394 784", href: "tel:+40736394784" },
];

export default function LegalDataPage() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-28 -top-28 h-[360px] w-[360px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--navy-tint), transparent 70%)" }}
      />

      <Header />

      <main className="relative mx-auto w-full max-w-[720px] flex-1 px-5 py-12 sm:px-8">
        <h1
          className="grotesk m-0 font-extrabold leading-[1.05] tracking-[-0.02em]"
          style={{ fontSize: "clamp(30px, 5vw, 44px)", color: "var(--ink)" }}
        >
          Date legale
        </h1>

        <section className="mt-10">
          <h2 className="grotesk m-0 text-[20px] font-extrabold" style={{ color: "var(--ink)" }}>
            Cine operează, de fapt
          </h2>
          <p className="m-0 mt-3 max-w-[62ch] leading-relaxed" style={{ color: "var(--ink-soft)", fontSize: "15.5px" }}>
            Haihui Storage este un proiect al WEBBINGHUB S.R.L., societatea care
            operează serviciul în nume propriu: emite factura, încheie contractul
            și răspunde față de client pentru fiecare rezervare.
          </p>
        </section>

        <div
          className="mt-8 overflow-hidden rounded-2xl border-[1.5px]"
          style={{ borderColor: "var(--rule)", background: "var(--surface)", boxShadow: "var(--shadow)" }}
        >
          {rows.map((row, i) => (
            <div
              key={row.label}
              className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4"
              style={{ borderTop: i === 0 ? "none" : "1px solid var(--rule-soft)" }}
            >
              <span
                className="mono text-[11.5px] font-bold uppercase tracking-[0.1em]"
                style={{ color: "var(--ink-soft)" }}
              >
                {row.label}
              </span>
              {row.href ? (
                <a
                  href={row.href}
                  className="text-[15px] font-medium underline decoration-dotted underline-offset-4"
                  style={{ color: "var(--navy)" }}
                >
                  {row.value}
                </a>
              ) : (
                <span className="text-[15px] font-medium" style={{ color: "var(--ink)" }}>
                  {row.value}
                </span>
              )}
            </div>
          ))}
        </div>

        <p className="m-0 mt-8 max-w-[62ch] leading-relaxed" style={{ color: "var(--ink-soft)", fontSize: "14.5px" }}>
          Marca Haihui Storage și platforma sunt operate de WEBBINGHUB S.R.L., cu
          datele de identificare de mai sus. Pentru orice sesizare legată de o
          rezervare, folosește datele de contact.
        </p>
      </main>
    </div>
  );
}
