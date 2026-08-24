"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { api } from "@/lib/api";
import { useApiQuery } from "@/lib/useApiQuery";
import type { StaffMember } from "@/lib/locations";
import Spinner from "./Spinner";

/** Admin-only staff roster for one location, with per-row activate/deactivate. */
export default function StaffRoster({ locationId }: { locationId: string }) {
  const t = useTranslations("staff");
  const locale = useLocale();
  const { state, reload } = useApiQuery<StaffMember[]>(`/admin/locations/${locationId}/staff`);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");

  const roleLabel = (role: string) => (role === "owner" ? t("roleOwner") : t("roleStaff"));
  const loginAt = (iso: string | null) =>
    iso ? new Intl.DateTimeFormat(locale, { dateStyle: "short", timeStyle: "short" }).format(new Date(iso)) : t("neverLoggedIn");

  async function toggle(s: StaffMember) {
    setBusy(s.staff_id);
    setError("");
    const action = s.is_active ? "deactivate" : "reactivate";
    try {
      await api.post(`/admin/staff/${s.staff_id}/${action}`);
      reload();
    } catch {
      setError(t("actionError"));
    } finally {
      setBusy(null);
    }
  }

  const staff = state.status === "success" ? state.data : [];

  return (
    <div>
      <h3 className="grotesk m-0 text-[17px] font-extrabold" style={{ color: "var(--ink)" }}>
        {t("title")}
      </h3>

      <div className="mt-4">
        {state.status === "loading" && <Spinner />}
        {state.status === "error" && (
          <p className="m-0 text-[14px]" style={{ color: "var(--stop)" }}>
            {t("loadError")}
          </p>
        )}
        {state.status === "success" && staff.length === 0 && (
          <p className="m-0 text-[14px]" style={{ color: "var(--ink-soft)" }}>
            {t("empty")}
          </p>
        )}
        {staff.length > 0 && (
          <div className="flex flex-col gap-2">
            {staff.map((s) => (
              <div
                key={s.staff_id}
                className="flex items-center justify-between gap-3 rounded-xl border-[1.5px] px-4 py-3"
                style={{ borderColor: "var(--rule)", background: "var(--surface)", opacity: s.is_active ? 1 : 0.6 }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="grotesk text-[14.5px] font-bold" style={{ color: "var(--ink)" }}>
                      {s.name}
                    </span>
                    <span className="mono text-[11px]" style={{ color: "var(--ink-soft)" }}>
                      {roleLabel(s.role)}
                    </span>
                    {!s.is_active && (
                      <span
                        className="mono rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.04em]"
                        style={{ background: "var(--stop-tint)", color: "var(--stop)" }}
                      >
                        {t("inactive")}
                      </span>
                    )}
                  </div>
                  <span className="mono block text-[11.5px]" style={{ color: "var(--ink-soft)" }}>
                    {t("lastLogin")}: {loginAt(s.last_login_at)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(s)}
                  disabled={busy === s.staff_id}
                  className="mono shrink-0 text-[12.5px] font-bold underline disabled:opacity-50"
                  style={{ color: s.is_active ? "var(--stop)" : "var(--go)" }}
                >
                  {s.is_active ? t("deactivate") : t("reactivate")}
                </button>
              </div>
            ))}
          </div>
        )}
        {error && (
          <p className="m-0 mt-3 text-[13px]" role="alert" style={{ color: "var(--stop)" }}>
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
