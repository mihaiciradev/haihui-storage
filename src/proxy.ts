import { NextRequest, NextResponse } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createIntlMiddleware(routing);

function withoutLocalePrefix(pathname: string) {
  return pathname.replace(/^\/en(?=\/|$)/, "") || "/";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const path = withoutLocalePrefix(pathname);
  const prefix = pathname.startsWith("/en") ? "/en" : "";

  // Presence-only gating: confirms a session cookie exists, not that it's
  // still valid. Real per-request authorization must happen server-side
  // against the API. TODO(backend): once GET /auth/me (and /partner/me,
  // /admin/me) exist, validate the session here instead of just checking
  // for the cookie.
  if (path === "/partner/dashboard" && !request.cookies.has("hh_staff_session")) {
    return NextResponse.redirect(new URL(`${prefix}/partner`, request.url));
  }

  if (path === "/admin" && !request.cookies.has("hh_admin_session")) {
    return NextResponse.redirect(new URL(`${prefix}/admin/login`, request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/login/:path*", "/partner/:path*", "/admin/:path*", "/cont/:path*", "/en/:path*"],
};
