"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { api, ApiError } from "@/lib/api";
import { useApiQuery } from "@/lib/useApiQuery";
import { formatDate, shortTime, todayISO, type LocationOverride } from "@/lib/locations";
import Spinner from "./Spinner";

/**
 * Manage per-date closures / special hours for one location. Shared by the owner
 * panel (basePath="/partner/location/overrides") and the admin per-shop page
 * (basePath="/admin/locations/{id}/overrides") — same list/add/delete behavior.
 */
export default function LocationOverrides({ basePath }: { basePath: string }) {
  const t = useTranslations("overrides");
  const locale = useLocale();
  const { state, reload } = useApiQuery<LocationOverride[]>(basePath);

  const [date, setDate] = useState("");
  const [closed, setClosed] = useState(true);
  const [openTime, setOpenTime] = useState("");
  const [closeTime, setCloseTime] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [removing, setRemoving] = useState<string | null>(null);

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!date) return;
    if (!closed && (!openTime || !closeTime)) {
      setError(t("needTimes"));
      return;
    }
    setError("");
    setSaving(true);
    const body = closed
      ? { date, closed: true }
      : { date, closed: false, open_time: `${openTime}:00`, close_time: `${closeTime}:00` };
    try {
      await api.post(basePath, body);
      setDate("");
      setClosed(true);
      setOpenTime("");
      setCloseTime("");
      reload();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : t("saveError"));
    } finally {
      setSaving(false);
    }
  }

  async function remove(d: string) {
    setRemoving(d);
    setError("");
    try {
      await api.del(`${basePath}/${d}`);
      reload();
    } catch {
      setError(t("removeError"));
    } finally {
      setRemoving(null);
    }
  }

  const overrides = state.status === "success" ? state.data : [];

  return (
    <div>
      <h3 className="grotesk m-0 text-[17px] font-extrabold" style={{ color: "var(--ink)" }}>
        {t("title")}
      </h3>
      <p className="m-0 mt-1 text-[13.5px]" style={{ color: "var(--ink-soft)" }}>
        {t("subtitle")}
      </p>

      {/* List of upcoming overrides */}
      <div className="mt-4">
        {state.status === "loading" && <Spinner />}
        {state.status === "error" && (
          <p className="m-0 text-[14px]" style={{ color: "var(--stop)" }}>
            {t("loadError")}
          </p>
        )}
        {state.status === "success" && overrides.length === 0 && (
          <p className="m-0 text-[14px]" style={{ color: "var(--ink-soft)" }}>
            {t("empty")}
          </p>
        )}
        {overrides.length > 0 && (
          <div className="flex flex-col gap-2">
            {overrides.map((o) => (
              <div
                key={o.date}
                className="flex items-center justify-between gap-3 rounded-xl border-[1.5px] px-4 py-2.5"
                style={{ borderColor: "var(--rule)", background: "var(--surface)" }}
              >
                <div className="min-w-0">
                  <span className="grotesk text-[14px] font-bold" style={{ color: "var(--ink)" }}>
                    {formatDate(o.date, locale)}
                  </span>
                  <span className="mono ml-2 text-[12.5px]" style={{ color: o.closed ? "var(--stop)" : "var(--ink-soft)" }}>
                    {o.closed
                      ? t("closedTag")
                      : `${shortTime(o.open_time ?? "")}–${shortTime(o.close_time ?? "")}`}
                  </span>
                  {o.created_by && (
                    <span className="mono ml-2 text-[11px]" style={{ color: "var(--ink-soft)" }}>
                      · {t("byLabel", { who: o.created_by })}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => remove(o.date)}
                  disabled={removing === o.date}
                  className="mono shrink-0 text-[12.5px] font-bold underline disabled:opacity-50"
                  style={{ color: "var(--stop)" }}
                >
                  {t("remove")}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / update form */}
      <form
        onSubmit={save}
        className="mt-4 rounded-xl border-[1.5px] p-4"
        style={{ borderColor: "var(--rule)" }}
      >
        <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
          {t("addTitle")}
        </span>
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
              {t("dateLabel")}
            </span>
            <input
              type="date"
              required
              min={todayISO()}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-lg border-[1.5px] px-3 py-2 text-[14px] outline-none focus:border-[var(--navy)]"
              style={{ borderColor: "var(--rule)", background: "var(--surface)", color: "var(--ink)" }}
            />
          </label>

          {!closed && (
            <>
              <label className="flex flex-col gap-1">
                <span className="text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
                  {t("openLabel")}
                </span>
                <input
                  type="time"
                  value={openTime}
                  onChange={(e) => setOpenTime(e.target.value)}
                  className="rounded-lg border-[1.5px] px-3 py-2 text-[14px] outline-none focus:border-[var(--navy)]"
                  style={{ borderColor: "var(--rule)", background: "var(--surface)", color: "var(--ink)" }}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
                  {t("closeLabel")}
                </span>
                <input
                  type="time"
                  value={closeTime}
                  onChange={(e) => setCloseTime(e.target.value)}
                  className="rounded-lg border-[1.5px] px-3 py-2 text-[14px] outline-none focus:border-[var(--navy)]"
                  style={{ borderColor: "var(--rule)", background: "var(--surface)", color: "var(--ink)" }}
                />
              </label>
            </>
          )}

          <button
            type="submit"
            disabled={saving}
            className="grotesk rounded-lg px-5 py-2.5 text-[14px] font-bold text-white disabled:opacity-60"
            style={{ background: "var(--navy)" }}
          >
            {saving ? t("saving") : t("save")}
          </button>
        </div>

        <label className="mt-3 flex cursor-pointer items-center gap-2">
          <input type="checkbox" checked={closed} onChange={(e) => setClosed(e.target.checked)} />
          <span className="text-[13.5px]" style={{ color: "var(--ink)" }}>
            {t("closedToggle")}
          </span>
        </label>

        {error && (
          <p className="m-0 mt-3 text-[13px]" role="alert" style={{ color: "var(--stop)" }}>
            {error}
          </p>
        )}
      </form>
    </div>
  );
}
