"use client";

import { useLocale } from "next-intl";
import { initials, roleLabel, sessionName, useSession } from "@/lib/session";

/**
 * Signed-in identity chip for panel headers: an initials avatar plus the
 * user's name/email (falling back to a role label). Renders nothing when there
 * is no session in context, so it's safe to drop into any shell.
 */
export default function UserBadge() {
  const session = useSession();
  const locale = useLocale();
  if (!session) return null;

  const name = sessionName(session);
  const label = name ?? roleLabel(session.role, locale);

  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <span
        aria-hidden
        className="grotesk flex h-8 w-8 flex-none items-center justify-center rounded-full text-[12px] font-bold"
        style={{ background: "var(--navy-tint)", color: "var(--navy)" }}
      >
        {initials(label)}
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="grotesk truncate text-[13px] font-bold" style={{ color: "var(--ink)" }}>
          {label}
        </span>
        <span className="mono text-[10px] uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
          {roleLabel(session.role, locale)}
        </span>
      </span>
    </span>
  );
}
