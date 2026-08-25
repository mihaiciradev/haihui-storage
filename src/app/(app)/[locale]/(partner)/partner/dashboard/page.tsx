"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { api, isStatus } from "@/lib/api";
import { useApiQuery } from "@/lib/useApiQuery";
import {
  formatDate,
  shortTime,
  weekdayLabel,
  WEEKDAYS,
  type BookingStatus,
  type LocationStatus,
  type PartnerBooking,
  type PartnerLocation,
} from "@/lib/locations";
import AuthGuard from "../../../components/AuthGuard";
import PanelShell from "../../../components/PanelShell";
import Spinner from "../../../components/Spinner";
import BookingActionModal from "../../../components/BookingActionModal";
import LocationOverrides from "../../../components/LocationOverrides";
import LocationPhotos from "../../../components/LocationPhotos";

function bookingStatusColor(status: BookingStatus): { bg: string; fg: string } {
  if (status === "confirmed") return { bg: "var(--navy-tint)", fg: "var(--navy)" };
  if (status === "stored") return { bg: "var(--brass-tint)", fg: "var(--brass-deep)" };
  if (status === "cancelled") return { bg: "var(--stop-tint)", fg: "var(--stop)" };
  return { bg: "var(--go-tint)", fg: "var(--go)" };
}

function locationStatusColor(status: LocationStatus): { bg: string; fg: string } {
  if (status === "active") return { bg: "var(--go-tint)", fg: "var(--go)" };
  if (status === "paused") return { bg: "var(--brass-tint)", fg: "var(--brass-deep)" };
  return { bg: "var(--stop-tint)", fg: "var(--stop)" };
}

function StaffBookings() {
  const t = useTranslations("partner.ops");
  const tGuide = useTranslations("guide");
  const locale = useLocale();
  const { state, reload } = useApiQuery<PartnerBooking[]>("/partner/bookings");
  const [selected, setSelected] = useState<PartnerBooking | null>(null);
  const [lookupValue, setLookupValue] = useState("");
  const [lookingUp, setLookingUp] = useState(false);
  const [lookupError, setLookupError] = useState("");

  const statusLabel = (s: BookingStatus) =>
    s === "confirmed"
      ? t("statusConfirmed")
      : s === "stored"
        ? t("statusStored")
        : s === "cancelled"
          ? t("statusCancelled")
          : t("statusReleased");

  async function lookup(e: FormEvent) {
    e.preventDefault();
    const raw = lookupValue.trim();
    if (!raw) return;
    setLookingUp(true);
    setLookupError("");
    let query: string;
    if (/^hh-/i.test(raw)) {
      query = `code=${encodeURIComponent(raw)}`;
    } else {
      const m = raw.match(/\/booking\/([^/?#]+)/);
      query = `token=${encodeURIComponent(m ? m[1] : raw)}`;
    }
    try {
      const b = await api.get<PartnerBooking>(`/partner/bookings/lookup?${query}`);
      setSelected(b);
      setLookupValue("");
    } catch {
      setLookupError(t("lookupError"));
    } finally {
      setLookingUp(false);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="grotesk m-0 text-[26px] font-extrabold" style={{ color: "var(--ink)" }}>
            {t("title")}
          </h1>
          <p className="m-0 mt-1 text-[14.5px]" style={{ color: "var(--ink-soft)" }}>
            {t("subtitle")}
          </p>
        </div>
        <Link href="/partner/guide" className="mono text-[13px] font-bold underline" style={{ color: "var(--navy)" }}>
          {tGuide("link")}
        </Link>
      </div>

      {/* Lookup */}
      <form
        onSubmit={lookup}
        className="mt-6 rounded-2xl border-[1.5px] p-5"
        style={{ borderColor: "var(--rule)", background: "var(--surface)", boxShadow: "var(--shadow)" }}
      >
        <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
          {t("lookupTitle")}
        </span>
        <div className="mt-2 flex gap-2">
          <input
            value={lookupValue}
            onChange={(e) => setLookupValue(e.target.value)}
            placeholder={t("lookupPlaceholder")}
            className="min-w-0 flex-1 rounded-xl border-[1.5px] px-4 py-2.5 text-[15px] outline-none focus:border-[var(--navy)]"
            style={{ borderColor: "var(--rule)", background: "var(--surface)", color: "var(--ink)" }}
          />
          <button
            type="submit"
            disabled={lookingUp}
            className="grotesk shrink-0 rounded-xl px-5 py-2.5 text-[14px] font-bold text-white disabled:opacity-60"
            style={{ background: "var(--navy)" }}
          >
            {lookingUp ? t("processing") : t("lookupSubmit")}
          </button>
        </div>
        {lookupError && (
          <p className="m-0 mt-2 text-[13px]" style={{ color: "var(--stop)" }}>
            {lookupError}
          </p>
        )}
      </form>

      {/* List */}
      <div className="mt-6">
        {state.status === "loading" && <Spinner />}

        {state.status === "error" && (
          <div>
            <p className="m-0 text-[15px]" style={{ color: "var(--stop)" }}>
              {t("listError")}
            </p>
            <button onClick={reload} className="mono mt-3 text-[13px] font-bold underline" style={{ color: "var(--navy)" }}>
              {t("reload")}
            </button>
          </div>
        )}

        {state.status === "success" && state.data.length === 0 && (
          <p className="m-0 text-[15px]" style={{ color: "var(--ink-soft)" }}>
            {t("listEmpty")}
          </p>
        )}

        {state.status === "success" && state.data.length > 0 && (
          <div className="flex flex-col gap-2.5">
            {state.data.map((b) => {
              const c = bookingStatusColor(b.status);
              return (
                <button
                  key={b.id}
                  onClick={() => setSelected(b)}
                  className="flex items-center justify-between gap-4 rounded-xl border-[1.5px] px-4 py-3 text-left transition-colors hover:border-[var(--navy)]"
                  style={{ borderColor: "var(--rule)", background: "var(--surface)" }}
                >
                  <div className="min-w-0">
                    <span className="mono text-[14px] font-bold" style={{ color: "var(--ink)" }}>
                      {b.code}
                    </span>
                    <span className="block truncate text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
                      {b.guest_phone} ·{" "}
                      {b.pickup_date && b.pickup_date > b.storage_date
                        ? `${formatDate(b.storage_date, locale)} → ${formatDate(b.pickup_date, locale)}`
                        : formatDate(b.storage_date, locale)}
                    </span>
                  </div>
                  <span
                    className="mono shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em]"
                    style={{ background: c.bg, color: c.fg }}
                  >
                    {statusLabel(b.status)}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <BookingActionModal
          booking={selected}
          onClose={() => setSelected(null)}
          onUpdated={(b) => {
            setSelected(b);
            reload();
          }}
        />
      )}
    </div>
  );
}

function OwnerLocationSection() {
  const t = useTranslations("partner.panel");
  const tStatus = useTranslations("common.status");
  const tItems = useTranslations("common.itemTypes");
  const locale = useLocale();
  const { state } = useApiQuery<PartnerLocation>("/partner/location");

  // Only owners get this data; plain staff get 403 and simply see no section.
  if (state.status !== "success") return null;

  const loc = state.data;
  const c = locationStatusColor(loc.status);
  const statusLabel =
    loc.status === "active" ? tStatus("active") : loc.status === "paused" ? tStatus("paused") : tStatus("delisted");
  const itemLabel = (it: string) =>
    it === "bag" ? tItems("bag") : it === "trolley" ? tItems("trolley") : it === "oversized" ? tItems("oversized") : it;
  const hoursByDay = new Map(loc.hours.map((h) => [h.weekday, h]));

  return (
    <section className="mt-12 border-t pt-8" style={{ borderColor: "var(--rule)" }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="grotesk m-0 text-[20px] font-extrabold" style={{ color: "var(--ink)" }}>
          {loc.name}
        </h2>
        <span
          className="mono inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.04em]"
          style={{ background: c.bg, color: c.fg }}
        >
          {statusLabel}
        </span>
      </div>
      <p className="m-0 mt-2 text-[14px]" style={{ color: "var(--ink-soft)" }}>
        {loc.address} · {loc.city_slug}
      </p>

      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        <div>
          <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
            {t("itemsLabel")}
          </span>
          <ul className="m-0 mt-2 flex flex-col gap-1 p-0" style={{ listStyle: "none" }}>
            {loc.item_types.map((it) => (
              <li key={it.item_type} className="flex justify-between gap-4 text-[14px]">
                <span style={{ color: "var(--ink)" }}>{itemLabel(it.item_type)}</span>
                <span className="mono" style={{ color: "var(--ink-soft)" }}>
                  {t("capacityUnit", { count: it.daily_capacity })}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
            {t("hoursLabel")}
          </span>
          <ul className="m-0 mt-2 flex flex-col gap-1 p-0" style={{ listStyle: "none" }}>
            {WEEKDAYS.map((w) => {
              const h = hoursByDay.get(w);
              return (
                <li key={w} className="flex justify-between gap-4 text-[13.5px]">
                  <span className="capitalize" style={{ color: "var(--ink)" }}>
                    {weekdayLabel(w, locale)}
                  </span>
                  <span className="mono" style={{ color: h ? "var(--ink)" : "var(--ink-soft)" }}>
                    {h ? `${shortTime(h.open_time)}–${shortTime(h.close_time)}` : t("closed")}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mt-8 border-t pt-6" style={{ borderColor: "var(--rule)" }}>
        <LocationPhotos basePath="/partner/location/photos" />
      </div>

      <div className="mt-8 border-t pt-6" style={{ borderColor: "var(--rule)" }}>
        <LocationOverrides basePath="/partner/location/overrides" />
      </div>
    </section>
  );
}

export default function PartnerDashboardPage() {
  return (
    <AuthGuard endpoint="/partner/me" redirectTo="/partner">
      <PanelShell logoutEndpoint="/partner/auth/logout" logoutRedirect="/partner">
        <StaffBookings />
        <OwnerLocationSection />
      </PanelShell>
    </AuthGuard>
  );
}
