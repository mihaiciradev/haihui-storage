import { useTranslations } from "next-intl";
import AuthShell from "../../components/AuthShell";

export default function PartnerEntryPage() {
  const t = useTranslations("partner.roster");

  return (
    <AuthShell>
      <div className="text-center">
        <h1 className="grotesk m-0 text-[22px] font-extrabold" style={{ color: "var(--ink)" }}>
          {t("title")}
        </h1>
        <p className="m-0 mt-2 text-[14.5px]" style={{ color: "var(--ink-soft)" }}>
          {t("loadError")}
        </p>
      </div>
    </AuthShell>
  );
}
