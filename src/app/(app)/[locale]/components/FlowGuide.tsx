import type { ReactNode } from "react";

export interface FlowStep {
  title: string;
  body: string;
}

/** One labelled flow rendered as a numbered vertical timeline. */
export default function FlowGuide({
  icon,
  title,
  subtitle,
  steps,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  steps: FlowStep[];
}) {
  return (
    <section className="mt-12 first:mt-0">
      <div className="flex items-start gap-3">
        <span
          className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl"
          style={{ background: "var(--navy-tint)", color: "var(--navy)" }}
        >
          {icon}
        </span>
        <div>
          <h2 className="grotesk m-0 text-[20px] font-extrabold" style={{ color: "var(--ink)" }}>
            {title}
          </h2>
          <p className="m-0 mt-1 text-[14px]" style={{ color: "var(--ink-soft)" }}>
            {subtitle}
          </p>
        </div>
      </div>

      <ol
        className="relative mt-6 ml-[18px] list-none border-l-[1.5px] p-0 pl-8"
        style={{ borderColor: "var(--rule)" }}
      >
        {steps.map((step, i) => (
          <li key={i} className="relative pb-7 last:pb-0">
            <span
              className="mono absolute -left-[42px] top-0 flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-bold text-white"
              style={{ background: "var(--navy)" }}
            >
              {i + 1}
            </span>
            <b className="grotesk block text-[15px]" style={{ color: "var(--ink)" }}>
              {step.title}
            </b>
            <p className="m-0 mt-1 max-w-[58ch] text-[14px]" style={{ color: "var(--ink-soft)" }}>
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
