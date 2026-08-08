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
