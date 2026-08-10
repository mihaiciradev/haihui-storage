"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import AuthGuard from "../../../components/AuthGuard";
import PanelShell from "../../../components/PanelShell";
import FlowGuide, { type FlowStep } from "../../../components/FlowGuide";

const iconAdmin = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M12 3 19 6v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const iconOwner = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M4.5 9.5 5.4 5h13.2l.9 4.5M6 9.5V19h12V9.5M10 19v-4.5h4V19" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    <path d="M4 9.5a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" stroke="currentColor" strokeWidth="1.7" />
  </svg>
);

const iconTraveler = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <rect x="4.5" y="8" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.7" />
    <path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8" stroke="currentColor" strokeWidth="1.7" />
    <path d="M9 19v1M15 19v1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

function GuideContent() {
  const t = useTranslations("guide");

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
        {t("pageTitleAdmin")}
      </h1>
      <p className="m-0 mt-1.5 max-w-[60ch] text-[15px]" style={{ color: "var(--ink-soft)" }}>
        {t("introAdmin")}
      </p>

      <div className="mt-10">
        <FlowGuide icon={iconAdmin} title={t("admin.title")} subtitle={t("admin.subtitle")} steps={t.raw("admin.steps") as FlowStep[]} />
        <FlowGuide icon={iconOwner} title={t("owner.title")} subtitle={t("owner.subtitle")} steps={t.raw("owner.steps") as FlowStep[]} />
        <FlowGuide icon={iconTraveler} title={t("traveler.title")} subtitle={t("traveler.subtitle")} steps={t.raw("traveler.steps") as FlowStep[]} />
      </div>
    </div>
  );
}

export default function AdminGuidePage() {
  return (
    <AuthGuard endpoint="/admin/me" redirectTo="/admin/login">
      <PanelShell logoutEndpoint="/admin/auth/logout" logoutRedirect="/admin/login">
        <GuideContent />
      </PanelShell>
    </AuthGuard>
  );
}
