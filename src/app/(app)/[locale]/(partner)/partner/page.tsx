import { useTranslations } from "next-intl";
import AuthShell from "../../components/AuthShell";

export default function PartnerEntryPage() {
  const t = useTranslations("partner.entry");

  return (
    <AuthShell>
      <div className="text-center">
        <span
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl"
          style={{ background: "var(--navy-tint)", color: "var(--navy)" }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
            <rect x="4" y="4" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.6" />
            <rect x="14" y="4" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.6" />
            <rect x="4" y="14" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.6" />
            <path
              d="M14 14h3v3M20 14v.01M14 20h3M20 17.5V20"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h1
          className="grotesk m-0 mt-5 text-[22px] font-extrabold"
          style={{ color: "var(--ink)" }}
        >
          {t("title")}
        </h1>
        <p
          className="m-0 mt-2 text-[14.5px]"
          style={{ color: "var(--ink-soft)" }}
        >
          {t("body")}
        </p>
        <p
          className="mono m-0 mt-5 rounded-xl px-4 py-3 text-[12.5px]"
          style={{ background: "var(--tag)", color: "var(--brass-deep)" }}
        >
          {t("hint")}
        </p>
      </div>
    </AuthShell>
  );
}
