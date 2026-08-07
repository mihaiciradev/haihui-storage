import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Route protection is NOT done here. The session cookies are set by the API on a
// different registrable domain (haihui-api.fly.dev) with SameSite=None; Secure,
// so they are only ever sent to the API — never to this frontend origin. The
// edge middleware therefore can neither read nor forward them, and a presence
// check here would wrongly bounce authenticated users in production.
//
// Instead, each protected page validates the session in the browser against the
// matching /me endpoint via components/AuthGuard, where `credentials: "include"`
// attaches the API cookie. This middleware only handles i18n locale routing.
export const proxy = createIntlMiddleware(routing);

export const config = {
  matcher: [
    "/login/:path*",
    "/partner/:path*",
    "/admin/:path*",
    "/cont/:path*",
    "/en/:path*",
  ],
};
