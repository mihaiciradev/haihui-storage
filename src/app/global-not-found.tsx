import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "Pagina nu a fost găsită · Haihui Storage",
  description: "Pagina pe care o cauți nu există.",
};

export default function GlobalNotFound() {
  return (
    <html lang="ro" className={`${bricolage.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-28 -top-28 h-[400px] w-[400px] rounded-full opacity-70 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--brass-tint), transparent 70%)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-40 -left-32 h-[360px] w-[360px] rounded-full opacity-70 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--navy-tint), transparent 70%)" }}
          />

          <div className="relative flex items-center gap-2.5">
            <img src="/assets/haihui-logo-color.svg" alt="" width={26} height={33} />
            <span className="grotesk text-[16px] font-bold tracking-[-0.01em]" style={{ color: "var(--ink)" }}>
              Hai<span style={{ color: "var(--brass-deep)" }}>Hui</span>
            </span>
            <span
              className="mono text-[11px] font-medium uppercase tracking-[0.24em]"
              style={{ color: "var(--ink-soft)" }}
            >
              Storage
            </span>
          </div>

          <p
            className="grotesk relative m-0 mt-10 font-extrabold leading-none"
            style={{ fontSize: "clamp(72px, 18vw, 130px)", color: "var(--navy)" }}
          >
            404
          </p>
          <h1
            className="grotesk relative m-0 mt-2 text-[22px] font-extrabold"
            style={{ color: "var(--ink)" }}
          >
            Pagina nu a fost găsită
          </h1>
          <p className="relative m-0 mt-2 max-w-[42ch] text-[15px]" style={{ color: "var(--ink-soft)" }}>
            Linkul poate fi greșit sau pagina a fost mutată.
          </p>

          <a
            href="/"
            className="mono relative mt-8 inline-block rounded-xl px-6 py-3.5 text-[14px] font-bold text-white"
            style={{ background: "var(--navy)" }}
          >
            Înapoi la pagina principală
          </a>
        </div>
      </body>
    </html>
  );
}
