"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useApiQuery } from "@/lib/useApiQuery";
import type { AdminEvent } from "@/lib/locations";
import AuthGuard from "../../../components/AuthGuard";
import PanelShell from "../../../components/PanelShell";
import Spinner from "../../../components/Spinner";

// Fallback labels — used only when we can't build a full sentence (older events
// with thin payloads, or an action the backend added that we haven't templated).
const ACTION_LABELS: Record<string, { ro: string; en: string }> = {
  booking_created: { ro: "Rezervare creată", en: "Booking created" },
  booking_checked_in: { ro: "Bagaj predat", en: "Checked in" },
  booking_checked_out: { ro: "Bagaj ridicat", en: "Checked out" },
  bag_photo_uploaded: { ro: "Poză adăugată", en: "Photo added" },
  location_created: { ro: "Locație creată", en: "Location created" },
  staff_added: { ro: "Angajat adăugat", en: "Staff added" },
  pin_reset: { ro: "PIN resetat", en: "PIN reset" },
  login_token_rotated: { ro: "Cod QR rotit", en: "QR token rotated" },
  login: { ro: "Autentificare angajat", en: "Staff sign-in" },
  pin_login_failed: { ro: "Autentificare PIN eșuată", en: "Failed PIN attempt" },
  admin_login: { ro: "Autentificare admin", en: "Admin sign-in" },
  admin_totp_failed: { ro: "2FA admin eșuat", en: "Failed admin 2FA" },
  magic_link_login: { ro: "Autentificare prin link", en: "Magic-link sign-in" },
  usage_alert_sent: { ro: "Alertă de stocare", en: "Storage alert" },
};

const ACTOR_LABELS: Record<string, { ro: string; en: string }> = {
  user: { ro: "Călător", en: "Traveler" },
  staff: { ro: "Angajat", en: "Staff" },
  admin: { ro: "Admin", en: "Admin" },
  system: { ro: "Sistem", en: "System" },
};

function label(map: Record<string, { ro: string; en: string }>, key: string, locale: string): string {
  const m = map[key];
  if (m) return locale === "en" ? m.en : m.ro;
  return key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
}

/**
 * Human-readable sentence for an event, or null when the payload lacks the
 * fields we need (fall back to the action label + raw chips).
 */
function describe(ev: AdminEvent, locale: string, itemLabel: (it: string) => string): string | null {
  const p = ev.payload ?? {};
  const en = locale === "en";
  const s = (k: string): string | null => (typeof p[k] === "string" && p[k] ? (p[k] as string) : null);
  const items = Array.isArray(p.items) ? (p.items as { item_type: string; qty: number }[]) : null;
  const itemsText = items ? items.map((it) => `${it.qty} × ${itemLabel(it.item_type)}`).join(", ") : null;

  switch (ev.action) {
    case "booking_created": {
      const who = s("guest_email") ?? (en ? "A traveler" : "Un călător");
      const at = s("location_name");
      if (!itemsText || !at) return null;
      return en ? `${who} booked ${itemsText} at ${at}` : `${who} a rezervat ${itemsText} la ${at}`;
    }
    case "booking_checked_in": {
      const at = s("location_name");
      if (!itemsText || !at) return null;
      return en ? `Checked in ${itemsText} at ${at}` : `Predat ${itemsText} la ${at}`;
    }
    case "booking_checked_out": {
      const at = s("location_name");
      if (!itemsText || !at) return null;
      return en ? `Picked up ${itemsText} at ${at}` : `Ridicat ${itemsText} la ${at}`;
    }
    case "bag_photo_uploaded": {
      const code = s("code");
      if (!code) return null;
      return en ? `Photo added to ${code}` : `Poză adăugată la ${code}`;
    }
    case "location_created": {
      const name = s("name");
      if (!name) return null;
      const city = s("city_slug");
      return en ? `Location created: ${name}${city ? ` (${city})` : ""}` : `Locație creată: ${name}${city ? ` (${city})` : ""}`;
    }
    case "staff_added": {
      const who = s("staff_name");
      const at = s("location_name");
      if (!who || !at) return null;
      const role = s("role");
      return en
        ? `${who}${role ? ` (${role})` : ""} added to ${at}`
        : `${who}${role ? ` (${role})` : ""} adăugat la ${at}`;
    }
    case "pin_reset": {
      const who = s("staff_name");
      if (!who) return null;
      return en ? `PIN reset for ${who}` : `PIN resetat pentru ${who}`;
    }
    case "login_token_rotated": {
      const at = s("location_name");
      if (!at) return null;
      return en ? `QR token rotated for ${at}` : `Cod QR rotit pentru ${at}`;
    }
    case "login": {
      const who = s("staff_name");
      if (!who) return null;
      return en ? `${who} signed in` : `${who} s-a conectat`;
    }
    case "pin_login_failed": {
      const who = s("staff_name");
      if (!who) return null;
      return en ? `Failed PIN attempt for ${who}` : `Autentificare PIN eșuată pentru ${who}`;
    }
    case "admin_login": {
      const email = s("email");
      if (!email) return null;
      return en ? `Admin sign-in: ${email}` : `Autentificare admin: ${email}`;
    }
    case "admin_totp_failed": {
      const email = s("email");
      if (!email) return null;
      return en ? `Failed admin 2FA: ${email}` : `2FA admin eșuat: ${email}`;
    }
    case "magic_link_login": {
      const email = s("email");
      if (!email) return null;
      return en ? `${email} signed in` : `${email} s-a conectat`;
    }
    case "usage_alert_sent": {
      const pct = typeof p.storage_pct === "number" ? Math.round((p.storage_pct as number) * 100) : null;
      return en
        ? `Storage alert sent${pct != null ? ` (${pct}% used)` : ""}`
        : `Alertă de stocare trimisă${pct != null ? ` (${pct}% folosit)` : ""}`;
    }
    default:
      return null;
  }
}

function ActivityLog() {
  const t = useTranslations("admin.events");
  const tItems = useTranslations("common.itemTypes");
  const locale = useLocale();
  const { state } = useApiQuery<AdminEvent[]>("/admin/events?limit=100");

  const itemLabel = (it: string) =>
    it === "bag" ? tItems("bag") : it === "trolley" ? tItems("trolley") : it === "oversized" ? tItems("oversized") : it;
  const dt = (iso: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "short", timeStyle: "short" }).format(new Date(iso));

  return (
    <div>
      <Link href="/admin" className="mono text-[12.5px] font-bold uppercase tracking-[0.08em]" style={{ color: "var(--ink-soft)" }}>
        ← {t("back")}
      </Link>
      <h1 className="grotesk m-0 mt-3 text-[26px] font-extrabold" style={{ color: "var(--ink)" }}>
        {t("title")}
      </h1>

      <div className="mt-6">
        {state.status === "loading" && <Spinner />}

        {state.status === "error" && (
          <p className="m-0 text-[15px]" style={{ color: "var(--stop)" }}>
            {t("loadError")}
          </p>
        )}

        {state.status === "success" && state.data.length === 0 && (
          <p className="m-0 text-[15px]" style={{ color: "var(--ink-soft)" }}>
            {t("empty")}
          </p>
        )}

        {state.status === "success" && state.data.length > 0 && (
          <div className="flex flex-col gap-2.5">
            {state.data.map((ev) => {
              const sentence = describe(ev, locale, itemLabel);
              const code = typeof ev.payload?.code === "string" ? (ev.payload.code as string) : null;
              const entries = sentence ? [] : Object.entries(ev.payload ?? {});
              return (
                <div
                  key={ev.id}
                  className="rounded-xl border-[1.5px] px-4 py-3"
                  style={{ borderColor: "var(--rule)", background: "var(--surface)" }}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="grotesk text-[14.5px] font-bold" style={{ color: "var(--ink)" }}>
                      {sentence ?? label(ACTION_LABELS, ev.action, locale)}
                    </span>
                    <span className="mono shrink-0 text-[11.5px]" style={{ color: "var(--ink-soft)" }}>
                      {dt(ev.created_at)}
                    </span>
                  </div>
                  <div className="mt-1 text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
                    {label(ACTOR_LABELS, ev.actor_type, locale)} · {ev.entity_type}
                    {code ? ` · ${code}` : ""}
                    {ev.ip ? ` · ${ev.ip}` : ""}
                  </div>
                  {entries.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {entries.map(([k, v]) => (
                        <span
                          key={k}
                          className="mono rounded-md px-2 py-0.5 text-[11px]"
                          style={{ background: "var(--tag)", color: "var(--ink-soft)" }}
                        >
                          {k}: {typeof v === "object" ? JSON.stringify(v) : String(v)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminEventsPage() {
  return (
    <AuthGuard endpoint="/admin/me" redirectTo="/admin/login">
      <PanelShell logoutEndpoint="/admin/auth/logout" logoutRedirect="/admin/login">
        <ActivityLog />
      </PanelShell>
    </AuthGuard>
  );
}
