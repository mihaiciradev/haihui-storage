"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import type { CreatedLocation } from "@/lib/locations";
import AuthGuard from "../../../components/AuthGuard";
import PanelShell from "../../../components/PanelShell";
import LocationForm from "../../../components/LocationForm";
import TokenReveal from "../../../components/TokenReveal";

function NewLocation() {
  const t = useTranslations("admin.form");
  const router = useRouter();
  const [created, setCreated] = useState<CreatedLocation | null>(null);

  if (created) {
    return <TokenReveal result={created} onDone={() => router.replace("/admin")} />;
  }

  return (
    <div>
      <Link
        href="/admin"
        className="mono text-[12.5px] font-bold uppercase tracking-[0.08em]"
        style={{ color: "var(--ink-soft)" }}
      >
        ← {t("back")}
      </Link>
      <h1 className="grotesk m-0 mt-3 text-[26px] font-extrabold" style={{ color: "var(--ink)" }}>
        {t("title")}
      </h1>
      <div className="mt-7">
        <LocationForm onCreated={setCreated} />
      </div>
    </div>
  );
}

export default function AdminNewLocationPage() {
  return (
    <AuthGuard endpoint="/admin/me" redirectTo="/admin/login">
      <PanelShell logoutEndpoint="/admin/auth/logout" logoutRedirect="/admin/login">
        <NewLocation />
      </PanelShell>
    </AuthGuard>
  );
}
