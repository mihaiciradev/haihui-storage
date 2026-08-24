"use client";

import { createContext, useContext } from "react";

export type SessionRole = "admin" | "partner" | "traveler";

/**
 * The authenticated session, as surfaced by AuthGuard once a `/me` call
 * succeeds. The API's `/me` payload shape isn't pinned here, so we keep the
 * raw object and read known identity fields defensively (see `sessionName`).
 */
export interface Session {
  role: SessionRole;
  raw: Record<string, unknown>;
}

const SessionContext = createContext<Session | null>(null);

export const SessionProvider = SessionContext.Provider;

export function useSession(): Session | null {
  return useContext(SessionContext);
}

/** Human-facing role label, used as a fallback when `/me` carries no name. */
export function roleLabel(role: SessionRole, lang: string): string {
  const en = lang === "en";
  if (role === "admin") return en ? "Administrator" : "Administrator";
  if (role === "partner") return en ? "Partner" : "Partener";
  return en ? "Account" : "Cont";
}

const NAME_FIELDS = [
  "name",
  "staff_name",
  "full_name",
  "display_name",
  "email",
  "staff_email",
] as const;

/** First present, non-empty human identifier from a `/me` payload, or null. */
export function sessionName(session: Session | null): string | null {
  if (!session) return null;
  for (const key of NAME_FIELDS) {
    const v = session.raw[key];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return null;
}

/** Up to two uppercase initials from a name or email local-part. */
export function initials(text: string): string {
  const base = text.includes("@") ? text.split("@")[0] : text;
  const parts = base.split(/[\s._-]+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
