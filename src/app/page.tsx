import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coming soon",
  description:
    "Haihui Storage is packing up something new — the booking layer for city luggage storage in Romania. Check back soon.",
};

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center px-5 py-16 sm:px-8">
      <div
        className="relative w-full max-w-[560px] overflow-hidden rounded-tl-[14px] rounded-tr-[14px] rounded-br-[26px] rounded-bl-[14px] border-[1.5px] py-9 pl-12 pr-8 sm:pl-14 sm:pr-10"
        style={{
          background: "var(--tag)",
          borderColor: "var(--rule)",
          boxShadow: "var(--shadow)",
        }}
      >
        <span
          aria-hidden
          className="absolute bottom-0 top-0 left-[30px] w-0 border-l-2"
          style={{ borderLeftStyle: "dashed", borderLeftColor: "#CDBF9F" }}
        />
        <span
          aria-hidden
          className="absolute left-[11px] top-6 h-3.5 w-3.5 rounded-full border-[1.5px]"
          style={{ background: "var(--paper)", borderColor: "#BCAD89" }}
        />

        <p
          className="mono m-0 mb-3.5 text-[11.5px] font-medium uppercase tracking-[0.22em]"
          style={{ color: "var(--brass-deep)" }}
        >
          Haihui Storage · status
        </p>

        <h1
          className="grotesk m-0 font-extrabold leading-[0.98] tracking-[-0.02em]"
          style={{ fontSize: "clamp(34px, 6.2vw, 52px)", color: "var(--ink)" }}
        >
          Work in progress
        </h1>
        <p
          className="grotesk m-0 mt-3 font-medium"
          style={{ fontSize: "clamp(15px, 2.4vw, 20px)", color: "var(--ink-soft)" }}
        >
          We&rsquo;re building the booking layer, the trust layer, and the map for city
          luggage storage. Bags go in the back room — the site is still in the suitcase.
        </p>

        <p
          className="m-0 mt-5 border-t pt-4 text-[13.5px] italic leading-snug"
          style={{ borderColor: "var(--rule)", color: "var(--ink-soft)" }}
        >
          Launching Brașov, București &amp; Timișoara —{" "}
          <b className="not-italic" style={{ color: "var(--brass-deep)" }}>
            1 August 2026
          </b>
          .
        </p>
      </div>
    </div>
  );
}
