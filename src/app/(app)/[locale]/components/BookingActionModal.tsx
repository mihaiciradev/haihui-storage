"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { api, ApiError, isStatus } from "@/lib/api";
import {
  formatDate,
  type BookingPhoto,
  type BookingStatus,
  type PartnerBooking,
} from "@/lib/locations";

function statusColor(status: BookingStatus): { bg: string; fg: string } {
  if (status === "confirmed") return { bg: "var(--navy-tint)", fg: "var(--navy)" };
  if (status === "stored") return { bg: "var(--brass-tint)", fg: "var(--brass-deep)" };
  if (status === "cancelled") return { bg: "var(--stop-tint)", fg: "var(--stop)" };
  return { bg: "var(--go-tint)", fg: "var(--go)" };
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-t py-2.5" style={{ borderColor: "var(--rule-soft)" }}>
      <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
        {label}
      </span>
      <div className="text-right text-[13.5px]" style={{ color: "var(--ink)" }}>
        {children}
      </div>
    </div>
  );
}

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];

export default function BookingActionModal({
  booking: initial,
  onClose,
  onUpdated,
}: {
  booking: PartnerBooking;
  onClose: () => void;
  onUpdated: (b: PartnerBooking) => void;
}) {
  const t = useTranslations("partner.ops");
  const tItems = useTranslations("common.itemTypes");
  const tShared = useTranslations("shared");
  const locale = useLocale();

  const [booking, setBooking] = useState(initial);
  const [acting, setActing] = useState(false);
  const [error, setError] = useState("");
  const [photos, setPhotos] = useState<BookingPhoto[]>([]);
  const [photosAvailable, setPhotosAvailable] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const itemLabel = (it: string) =>
    it === "bag" ? tItems("bag") : it === "trolley" ? tItems("trolley") : it === "oversized" ? tItems("oversized") : it;
  const statusLabel = (s: BookingStatus) =>
    s === "confirmed"
      ? t("statusConfirmed")
      : s === "stored"
        ? t("statusStored")
        : s === "cancelled"
          ? t("statusCancelled")
          : t("statusReleased");
  const dt = (iso: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "short", timeStyle: "short" }).format(new Date(iso));

  useEffect(() => {
    let cancelled = false;
    api
      .get<BookingPhoto[]>(`/partner/bookings/${booking.id}/photos`)
      .then((list) => {
        if (!cancelled) setPhotos(list);
      })
      .catch((err) => {
        if (!cancelled && isStatus(err, 503)) setPhotosAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, [booking.id]);

  async function act(action: "check-in" | "check-out") {
    setActing(true);
    setError("");
    try {
      const updated = await api.post<PartnerBooking>(`/partner/bookings/${booking.id}/${action}`);
      setBooking(updated);
      onUpdated(updated);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : tShared("genericError"));
    } finally {
      setActing(false);
    }
  }

  async function onPickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!ACCEPTED.includes(file.type) || file.size > 8 * 1024 * 1024) {
      setError(t("photoError"));
      return;
    }
    setUploading(true);
    setError("");
    const form = new FormData();
    form.append("photo", file);
    try {
      const photo = await api.upload<BookingPhoto>(`/partner/bookings/${booking.id}/photos`, form);
      setPhotos((p) => [...p, photo]);
      setBooking((b) => ({ ...b, photo_count: b.photo_count + 1 }));
    } catch (err) {
      if (isStatus(err, 503)) setPhotosAvailable(false);
      else setError(err instanceof ApiError ? err.message : t("photoError"));
    } finally {
      setUploading(false);
    }
  }

  const c = statusColor(booking.status);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4"
      style={{ background: "rgba(20,25,35,0.45)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="my-8 w-full max-w-[460px] rounded-2xl border-[1.5px] p-6"
        style={{ background: "var(--surface)", borderColor: "var(--rule)", boxShadow: "var(--shadow)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="mono text-[16px] font-bold" style={{ color: "var(--ink)" }}>
            {booking.code}
          </span>
          <span
            className="mono inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.04em]"
            style={{ background: c.bg, color: c.fg }}
          >
            {statusLabel(booking.status)}
          </span>
        </div>

        <div className="mt-4">
          <Row label={t("dateLabel")}>
            {booking.pickup_date && booking.pickup_date > booking.storage_date
              ? `${formatDate(booking.storage_date, locale)} → ${formatDate(booking.pickup_date, locale)}`
              : formatDate(booking.storage_date, locale)}
          </Row>
          <Row label={t("itemsLabel")}>
            <div className="flex flex-col items-end gap-0.5">
              {booking.items.map((it) => (
                <span key={it.item_type}>
                  {it.qty} × {itemLabel(it.item_type)}
                </span>
              ))}
            </div>
          </Row>
          <Row label={t("phoneLabel")}>
            <a href={`tel:${booking.guest_phone}`} style={{ color: "var(--navy)" }}>
              {booking.guest_phone}
            </a>
          </Row>
          <Row label={t("emailLabel")}>{booking.guest_email}</Row>
          {booking.checked_in_at && <Row label={t("checkedInAt")}>{dt(booking.checked_in_at)}</Row>}
          {booking.checked_out_at && <Row label={t("checkedOutAt")}>{dt(booking.checked_out_at)}</Row>}
        </div>

        {error && (
          <p className="m-0 mt-3 text-[13px]" role="alert" style={{ color: "var(--stop)" }}>
            {error}
          </p>
        )}

        {booking.status !== "released" && (
          <button
            type="button"
            onClick={() => act(booking.status === "confirmed" ? "check-in" : "check-out")}
            disabled={acting}
            className="grotesk mt-5 w-full rounded-xl px-6 py-3.5 text-[15px] font-bold text-white disabled:opacity-60"
            style={{ background: "var(--navy)" }}
          >
            {acting ? t("processing") : booking.status === "confirmed" ? t("checkIn") : t("checkOut")}
          </button>
        )}

        {/* Photos */}
        <div className="mt-6 border-t pt-4" style={{ borderColor: "var(--rule)" }}>
          <div className="flex items-center justify-between">
            <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
              {t("photosLabel")}
            </span>
            {photosAvailable && (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="mono text-[12.5px] font-bold underline disabled:opacity-50"
                style={{ color: "var(--navy)" }}
              >
                {uploading ? t("processing") : t("addPhoto")}
              </button>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={onPickFile} className="hidden" />
          {!photosAvailable ? (
            <p className="m-0 mt-2 text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
              {t("photosUnavailable")}
            </p>
          ) : photos.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {photos.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.id} src={p.url} alt="" className="h-16 w-16 rounded-lg object-cover" style={{ border: "1px solid var(--rule)" }} />
              ))}
            </div>
          ) : null}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="grotesk mt-5 w-full rounded-xl border-[1.5px] px-6 py-2.5 text-[14px] font-bold"
          style={{ borderColor: "var(--rule)", color: "var(--ink)" }}
        >
          {t("close")}
        </button>
      </div>
    </div>
  );
}
