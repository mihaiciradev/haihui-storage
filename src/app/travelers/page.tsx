import type { Metadata } from "next";
import Link from "next/link";
import ComingSoonTag from "../components/ComingSoonTag";

export const metadata: Metadata = {
  title: "Luggage storage for travelers",
  description:
    "Drop your bags at a trusted local shop near the station or city center. Book online, scan a QR, go explore — pick up whenever you're back.",
  alternates: {
    canonical: "/travelers",
  },
};

const steps = [
  {
    n: "1",
    color: "var(--navy)",
    title: "Find a shop near you",
    body: "Search the map for a partner shop close to the station, your hotel, or wherever you're headed next.",
  },
  {
    n: "2",
    color: "var(--brass-deep)",
    title: "Book and scan a QR",
    body: "Pay online in advance, then scan a code at drop-off. Your bags are photographed as proof, right in front of you.",
  },
  {
    n: "3",
    color: "var(--go)",
    title: "Pick up anytime",
    body: "Same code at pickup. No queues, no calls — just go back to exploring.",
  },
];

const trust = [
  {
    color: "var(--go)",
    tint: "var(--go-tint)",
    title: "Insured",
    body: "Every bag is covered while it's with a partner.",
    icon: (
      <path
        d="M12 3.5 5 6v5.2c0 4.4 3 7.4 7 9.3 4-1.9 7-4.9 7-9.3V6l-7-2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  {
    color: "var(--navy)",
    tint: "var(--navy-tint)",
    title: "Photographed",
    body: "Bags are logged with a photo the moment you drop them off.",
    icon: (
      <>
        <path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1-1.5h5l1 1.5h2A1.5 1.5 0 0 1 20 8.5V17a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17V8.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="12" cy="12.5" r="3" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  {
    color: "var(--brass-deep)",
    tint: "var(--brass-tint)",
    title: "Local & trusted",
    body: "Real shops and hostels you already pass by, not a locker in a basement.",
    icon: (
      <path
        d="M4.5 9.5 5.4 5h13.2l.9 4.5M6 9.5V19h12V9.5M10 19v-4.5h4V19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
];

export default function TravelersPage() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-20 h-[360px] w-[360px] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--navy-tint), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-20 h-[320px] w-[320px] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--brass-tint), transparent 70%)" }}
      />

      <header className="relative flex items-center gap-2.5 px-5 pt-6 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <img src="/assets/haihui-logo-color.svg" alt="" width={24} height={30} />
          <span className="grotesk text-[14px] font-bold tracking-[-0.01em]" style={{ color: "var(--ink)" }}>
            Hai<span style={{ color: "var(--brass-deep)" }}>Hui</span>
          </span>
        </Link>
      </header>

      <main className="relative mx-auto flex w-full max-w-[640px] flex-1 flex-col justify-center gap-10 px-5 py-12 sm:px-8">
        <div className="text-center sm:text-left">
          <span
            className="mono inline-block rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em]"
            style={{ background: "var(--navy-tint)", color: "var(--navy)" }}
          >
            For travelers
          </span>
          <h1
            className="grotesk m-0 mt-4 font-extrabold leading-[1.05] tracking-[-0.02em]"
            style={{ fontSize: "clamp(28px, 5vw, 42px)", color: "var(--ink)" }}
          >
            Drop your bags.
            <br />
            Go explore your city.
          </h1>
          <p
            className="m-0 mt-4 sm:max-w-[46ch]"
            style={{ fontSize: "clamp(15px, 2.2vw, 18px)", color: "var(--ink-soft)" }}
          >
            Trusted local shops near the station and city center hold your
            luggage for a few hours or a full day.
          </p>
        </div>

        <div className="grid gap-3">
          {steps.map((step) => (
            <div
              key={step.n}
              className="flex items-start gap-4 rounded-xl border-[1.5px] p-4"
              style={{ background: "var(--surface)", borderColor: "var(--rule)" }}
            >
              <span
                className="mono grotesk flex h-8 w-8 flex-none items-center justify-center rounded-full text-[13px] font-bold text-white"
                style={{ background: step.color }}
              >
                {step.n}
              </span>
              <div>
                <b className="grotesk block text-[15.5px]" style={{ color: "var(--ink)" }}>
                  {step.title}
                </b>
                <p className="m-0 mt-1 text-[14px]" style={{ color: "var(--ink-soft)" }}>
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {trust.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border-[1.5px] p-4"
              style={{ background: item.tint, borderColor: "var(--rule)" }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden style={{ color: item.color }}>
                {item.icon}
              </svg>
              <b className="grotesk mt-2 block text-[14.5px]" style={{ color: "var(--ink)" }}>
                {item.title}
              </b>
              <p className="m-0 mt-1 text-[13px]" style={{ color: "var(--ink-soft)" }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <ComingSoonTag
          headline="Booking is on its way — get ready to drop your bags and go."
          cities="Brașov · București · Timișoara"
        />
      </main>
    </div>
  );
}
