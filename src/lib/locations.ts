// Shared types + helpers for the location endpoints
// (POST/GET /admin/locations, GET /partner/location).

export type LocationStatus = "active" | "paused" | "delisted";
export type ItemTypeKey = "bag" | "trolley" | "oversized";

export const ITEM_TYPES: ItemTypeKey[] = ["bag", "trolley", "oversized"];
/** 0 = Monday … 6 = Sunday, matching the API's weekday encoding. */
export const WEEKDAYS = [0, 1, 2, 3, 4, 5, 6] as const;

export interface LocationItemType {
  item_type: string;
  daily_capacity: number;
}

export interface LocationHours {
  weekday: number;
  open_time: string; // "HH:MM:SS"
  close_time: string;
}

/** Row of GET /admin/locations. */
export interface LocationSummary {
  id: string;
  name: string;
  slug: string;
  city_slug: string;
  status: LocationStatus;
  created_at: string;
}

/** GET /partner/location (owner's own location). */
export interface PartnerLocation {
  id: string;
  name: string;
  slug: string;
  city_slug: string;
  address: string;
  lat: number;
  lng: number;
  description_ro: string | null;
  description_en: string | null;
  photos: string[];
  status: LocationStatus;
  revenue_share_pct: number;
  utm_code: string;
  google_maps_url: string | null;
  google_review_url: string | null;
  strike_count: number;
  item_types: LocationItemType[];
  hours: LocationHours[];
}

/** POST /admin/locations request body. */
export interface CreateLocationInput {
  name: string;
  city_slug: string;
  address: string;
  lat: number;
  lng: number;
  description_ro?: string;
  description_en?: string;
  google_maps_url?: string;
  google_review_url?: string;
  revenue_share_pct?: number;
  item_types: { item_type: ItemTypeKey; daily_capacity: number }[];
  hours?: { weekday: number; open_time: string; close_time: string }[];
  owner_name: string;
  owner_pin: string;
}

/** GET /cities (no auth) — reference data for the city_slug field. */
export interface City {
  slug: string;
  name_ro: string;
  name_en: string;
}

/** Localized city name. */
export function cityName(c: City, locale: string): string {
  return locale === "en" ? c.name_en : c.name_ro;
}

/** POST /admin/locations 201 response — includes the one-time QR credential. */
export interface CreatedLocation {
  id: string;
  slug: string;
  utm_code: string;
  location_login_token: string;
  owner_staff_id: string;
}

/** Localized weekday name for 0=Mon … 6=Sun (2024-01-01 was a Monday). */
export function weekdayLabel(weekday: number, locale: string): string {
  const d = new Date(Date.UTC(2024, 0, 1 + weekday));
  return new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" }).format(d);
}

/** "HH:MM:SS" → "HH:MM". */
export function shortTime(time: string): string {
  return time.slice(0, 5);
}

/** ISO date → locale medium date. */
export function formatDate(iso: string, locale: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(d);
}

/** Bytes → binary size label (e.g. 5242880 → "5 MB", 10737418240 → "10 GB"). */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let value = bytes / 1024;
  let i = 0;
  while (value >= 1024 && i < units.length - 1) {
    value /= 1024;
    i += 1;
  }
  const rounded = value < 10 ? Math.round(value * 10) / 10 : Math.round(value);
  return `${rounded} ${units[i]}`;
}

/** GET /admin/usage — account-wide R2 storage usage. */
export interface AdminUsage {
  r2: {
    month: string;
    storage_bytes: number;
    storage_limit_bytes: number;
    storage_pct: number;
    uploads_this_month: number;
    class_a_limit_month: number;
    class_a_pct: number;
    class_b_tracked: boolean;
  };
}

/** Row of GET /admin/events — append-only audit log. */
export interface AdminEvent {
  id: string;
  actor_type: "user" | "staff" | "admin" | "system";
  actor_id: string | null;
  entity_type: string;
  entity_id: string;
  action: string;
  payload: Record<string, unknown>;
  ip: string | null;
  created_at: string;
}

/** Amount in RON → localized currency string. */
export function formatRon(amount: number, locale: string): string {
  return new Intl.NumberFormat(locale === "en" ? "en" : "ro", {
    style: "currency",
    currency: "RON",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

/* ---- Public traveler-facing endpoints (no auth) ---- */

/** Row of GET /locations. */
export interface PublicLocationSummary {
  id: string;
  name: string;
  slug: string;
  city_slug: string;
  city_name_ro: string;
  city_name_en: string;
  from_price_ron: number;
  photos: string[];
}

export interface PublicItemType {
  item_type: string;
  price_ron: number;
  daily_capacity: number;
}

/** GET /locations/{slug}. */
export interface PublicLocation {
  id: string;
  name: string;
  slug: string;
  city_slug: string;
  city_name_ro: string;
  city_name_en: string;
  address: string;
  lat: number;
  lng: number;
  description_ro: string | null;
  description_en: string | null;
  photos: string[];
  status: LocationStatus;
  utm_code: string;
  google_maps_url: string | null;
  google_review_url: string | null;
  item_types: PublicItemType[];
  hours: LocationHours[];
}

export function localizedCityName(
  loc: { city_name_ro: string; city_name_en: string },
  locale: string,
): string {
  return locale === "en" ? loc.city_name_en : loc.city_name_ro;
}

export function localizedDescription(
  loc: { description_ro: string | null; description_en: string | null },
  locale: string,
): string | null {
  return locale === "en"
    ? loc.description_en ?? loc.description_ro
    : loc.description_ro ?? loc.description_en;
}

/** Row of GET /locations/search — already filtered + priced for the query. */
export interface LocationSearchResult {
  id: string;
  name: string;
  slug: string;
  city_slug: string;
  city_name_ro: string;
  city_name_en: string;
  address: string;
  lat: number;
  lng: number;
  photos: string[];
  total_price_ron: number;
  nights: number;
}

/** {bag:2, trolley:1} → ["bag:2","trolley:1"] for the repeatable `items` param. */
export function itemsToQuery(items: Record<string, number>): string[] {
  return Object.entries(items)
    .filter(([, qty]) => qty > 0)
    .map(([type, qty]) => `${type}:${qty}`);
}

/** ["bag:2","trolley:1"] → [{item_type:"bag", qty:2}, …]; drops malformed entries. */
export function parseItemsQuery(values: string[]): { item_type: string; qty: number }[] {
  return values
    .map((v) => {
      const [type, qty] = v.split(":");
      return { item_type: type, qty: parseInt(qty ?? "", 10) };
    })
    .filter((i) => i.item_type && Number.isFinite(i.qty) && i.qty > 0);
}

/* ---- Bookings (public, guest checkout) ---- */

export interface BookingItem {
  item_type: string;
  qty: number;
  unit_price_snapshot: number;
}

export interface CreateBookingInput {
  location_slug: string;
  storage_date: string; // YYYY-MM-DD
  pickup_date?: string; // YYYY-MM-DD; defaults to storage_date (same-day)
  items: { item_type: string; qty: number }[];
  guest_phone: string;
  // NOTE: no email — POST /bookings takes the email from the verified
  // hh_traveler_session (magic-link). Body must NOT include guest_email.
  source?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  locale?: string;
}

/** POST /bookings 201 response. */
export interface CreatedBooking {
  code: string;
  booking_token: string;
  status: string;
  storage_date: string;
  pickup_date: string;
  amount_total: number;
  currency: string;
  qr_url: string;
  items: BookingItem[];
}

export type BookingStatus = "confirmed" | "stored" | "released" | "cancelled";

/** Row of GET /partner/bookings + lookup + check-in/out (staff-facing). */
export interface PartnerBooking {
  id: string;
  code: string;
  status: BookingStatus;
  storage_date: string;
  pickup_date: string;
  guest_email: string;
  guest_phone: string;
  amount_total: number;
  currency: string;
  items: BookingItem[];
  created_at: string;
  checked_in_at: string | null;
  checked_out_at: string | null;
  photo_count: number;
}

/** GET /bookings — the caller's own booking history (no token/qr_url in list view). */
export interface TravelerBooking {
  id: string;
  code: string;
  status: BookingStatus;
  storage_date: string;
  pickup_date: string;
  amount_total: number;
  currency: string;
  items: BookingItem[];
  location_name: string;
  location_slug: string;
  created_at: string;
}

/** Row of GET /admin/locations/{id}/staff. */
export interface StaffMember {
  staff_id: string;
  name: string;
  role: string;
  is_active: boolean;
  last_login_at: string | null;
}

/** GET/POST /partner/location/photos (+ admin mirror) — a stored location photo. */
export interface LocationPhoto {
  key: string;
  url: string;
}

/**
 * A calendar override on a location's normal weekly hours.
 * GET/POST /partner/location/overrides + the /admin/locations/{id}/overrides mirror.
 */
export interface LocationOverride {
  date: string; // YYYY-MM-DD
  closed: boolean;
  open_time: string | null; // "HH:MM:SS" when closed=false
  close_time: string | null;
  created_by: string;
}

export interface BookingPhoto {
  id: string;
  url: string;
  taken_at: string;
}

/** GET /bookings/{token}. */
export interface Booking {
  code: string;
  status: string;
  storage_date: string;
  pickup_date: string;
  amount_total: number;
  currency: string;
  qr_url: string;
  items: BookingItem[];
  location_name: string;
  location_address: string;
  location_slug: string;
  created_at: string;
}

/**
 * Calendar days covered by a booking, matching the API's `nights`:
 * same-day (no pickup, or pickup ≤ storage) = 1; each extra day adds one.
 */
export function nightsBetween(storage: string, pickup?: string | null): number {
  if (!pickup || pickup <= storage) return 1;
  const a = new Date(`${storage}T00:00:00`);
  const b = new Date(`${pickup}T00:00:00`);
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return 1;
  return Math.round((b.getTime() - a.getTime()) / 86_400_000) + 1;
}

/** Today's date as YYYY-MM-DD (local). */
export function todayISO(): string {
  const d = new Date();
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/** YYYY-MM-DD `days` from today (local). */
export function isoPlusDays(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}
