import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import AuthGuard from "../../components/AuthGuard";
import AuthShell from "../../components/AuthShell";
import LogoutButton from "../../components/LogoutButton";

export default function ContPage() {
  const t = useTranslations("traveler.cont");
  const tBook = useTranslations("book");

  return (
    <AuthGuard endpoint="/auth/me" redirectTo="/login">
      <AuthShell>
        <div className="text-center">
          <h1 className="grotesk m-0 text-[22px] font-extrabold" style={{ color: "var(--ink)" }}>
            {t("title")}
          </h1>
          <p className="m-0 mt-2 text-[14.5px]" style={{ color: "var(--ink-soft)" }}>
            {t("body")}
          </p>
          <Link
            href="/l"
            className="grotesk mt-6 inline-block rounded-xl px-6 py-3.5 text-[15px] font-bold text-white"
            style={{ background: "var(--navy)" }}
          >
            {tBook("entryCta")}
          </Link>
          <div className="mt-5">
            <LogoutButton endpoint="/auth/logout" redirectTo="/login" />
          </div>
        </div>
      </AuthShell>
    </AuthGuard>
  );
}
