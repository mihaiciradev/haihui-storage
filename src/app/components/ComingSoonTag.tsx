export default function ComingSoonTag({
  headline,
  cities,
}: {
  headline: string;
  cities: string;
}) {
  return (
    <div
      className="relative mx-auto w-full max-w-[460px] overflow-hidden rounded-tl-[14px] rounded-tr-[14px] rounded-br-[26px] rounded-bl-[14px] border-[1.5px] py-7 pl-12 pr-7 sm:pl-14 sm:pr-9"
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
        className="mono m-0 text-[11px] font-medium uppercase tracking-[0.22em]"
        style={{ color: "var(--brass-deep)" }}
      >
        Coming soon
      </p>
      <p
        className="grotesk m-0 mt-2 font-bold leading-snug"
        style={{ fontSize: "17px", color: "var(--ink)" }}
      >
        {headline}
      </p>
      <p
        className="mono m-0 mt-3 text-[10.5px] uppercase tracking-[0.18em]"
        style={{ color: "var(--ink-soft)" }}
      >
        {cities}
      </p>
    </div>
  );
}
