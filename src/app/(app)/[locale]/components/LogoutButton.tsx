"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { api } from "@/lib/api";

export default function LogoutButton({
  endpoint,
  redirectTo,
}: {
  endpoint: string;
  redirectTo: string;
}) {
  const t = useTranslations("shared");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogout() {
    setLoading(true);
    try {
      await api.post(endpoint);
    } finally {
      router.replace(redirectTo);
    }
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="mono text-[12px] font-bold underline disabled:opacity-60"
      style={{ color: "var(--ink-soft)" }}
    >
      {t("logout")}
    </button>
  );
}
