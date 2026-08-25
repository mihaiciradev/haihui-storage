"use client";

import { Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { isStatus } from "@/lib/api";
import { useApiQuery } from "@/lib/useApiQuery";
import { formatDate, type BookingStatus, type PartnerBooking } from "@/lib/locations";
import AuthGuard from "../../../../components/AuthGuard";
import PanelShell from "../../../../components/PanelShell";
import Spinner from "../../../../components/Spinner";
import LocationOverrides from "../../../../components/LocationOverrides";
import LocationPhotos from "../../../../components/LocationPhotos";
import StaffRoster from "../../../../components/StaffRoster";

function statusColor(status: BookingStatus): { bg: string; fg: string } {
  if (status === "confirmed") return { bg: "var(--navy-tint)", fg: "var(--navy)" };
  if (status === "stored") return { bg: "var(--brass-tint)", fg: "var(--brass-deep)" };
  if (status === "cancelled") return { bg: "var(--stop-tint)", fg: "var(--stop)" };
  return { bg: "var(--go-tint)", fg: "var(--go)" };
}

function ShopBookings() {
  const t = useTranslations("admin.bookings");
  const tOps = useTranslations("partner.ops");
  const locale = useLocale();
  const params = useParams<{ locationId: string }>();
  const searchParams = useSearchParams();
  const name = searchParams.get("name") ?? "";
  const { state } = useApiQuery<PartnerBooking[]>(`/admin/locations/${params.locationId}/bookings`);

  const statusLabel = (s: BookingStatus) =>
    s === "confirmed"
      ? tOps("statusConfirmed")
      : s === "stored"
        ? tOps("statusStored")
        : s === "cancelled"
          ? tOps("statusCancelled")
          : tOps("statusReleased");
  const dt = (iso: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "short", timeStyle: "short" }).format(new Date(iso));

  return (
    <div>
      <Link href="/admin" className="mono text-[12.5px] font-bold uppercase tracking-[0.08em]" style={{ color: "var(--ink-soft)" }}>
        ← {t("back")}
      </Link>
      <h1 className="grotesk m-0 mt-3 text-[26px] font-extrabold" style={{ color: "var(--ink)" }}>
        {name || t("title")}
      </h1>
      {name && (
        <p className="m-0 mt-1 text-[14px]" style={{ color: "var(--ink-soft)" }}>
          {t("title")}
        </p>
      )}

      <div className="mt-6">
        {state.status === "loading" && <Spinner />}

        {state.status === "error" && (
          <p className="m-0 text-[15px]" style={{ color: "var(--stop)" }}>
            {isStatus(state.error, 404) ? t("notFound") : t("loadError")}
          </p>
        )}

        {state.status === "success" && state.data.length === 0 && (
          <p className="m-0 text-[15px]" style={{ color: "var(--ink-soft)" }}>
            {t("empty")}
          </p>
        )}

        {state.status === "success" && state.data.length > 0 && (
          <div className="flex flex-col gap-2.5">
            {state.data.map((b) => {
              const c = statusColor(b.status);
              return (
                <div
                  key={b.id}
                  className="rounded-xl border-[1.5px] px-4 py-3"
                  style={{ borderColor: "var(--rule)", background: "var(--surface)" }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono text-[14px] font-bold" style={{ color: "var(--ink)" }}>
                      {b.code}
                    </span>
                    <span
                      className="mono shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em]"
                      style={{ background: c.bg, color: c.fg }}
                    >
                      {statusLabel(b.status)}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
                    <span>
                      {b.pickup_date && b.pickup_date > b.storage_date
                        ? `${formatDate(b.storage_date, locale)} → ${formatDate(b.pickup_date, locale)}`
                        : formatDate(b.storage_date, locale)}
                    </span>
                    <span>{b.guest_phone}</span>
                    <span className="truncate">{b.guest_email}</span>
                    {b.checked_in_at && <span>{t("checkedIn")}: {dt(b.checked_in_at)}</span>}
                    {b.checked_out_at && <span>{t("checkedOut")}: {dt(b.checked_out_at)}</span>}
                    {b.photo_count > 0 && <span>{t("photos")}: {b.photo_count}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-10 border-t pt-8" style={{ borderColor: "var(--rule)" }}>
        <StaffRoster locationId={params.locationId} />
      </div>

      <div className="mt-10 border-t pt-8" style={{ borderColor: "var(--rule)" }}>
        <LocationPhotos basePath={`/admin/locations/${params.locationId}/photos`} />
      </div>

      <div className="mt-10 border-t pt-8" style={{ borderColor: "var(--rule)" }}>
        <LocationOverrides basePath={`/admin/locations/${params.locationId}/overrides`} />
      </div>
    </div>
  );
}

export default function AdminShopBookingsPage() {
  return (
    <AuthGuard endpoint="/admin/me" redirectTo="/admin/login">
      <PanelShell logoutEndpoint="/admin/auth/logout" logoutRedirect="/admin/login">
        <Suspense fallback={<Spinner />}>
          <ShopBookings />
        </Suspense>
      </PanelShell>
    </AuthGuard>
  );
}
