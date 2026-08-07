import { useTranslations } from "next-intl";
import AuthGuard from "../../components/AuthGuard";
import AuthShell from "../../components/AuthShell";
import LogoutButton from "../../components/LogoutButton";

export default function ContPage() {
  const t = useTranslations("traveler.cont");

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
          <div className="mt-6">
            <LogoutButton endpoint="/auth/logout" redirectTo="/login" />
          </div>
        </div>
      </AuthShell>
    </AuthGuard>
  );
}
