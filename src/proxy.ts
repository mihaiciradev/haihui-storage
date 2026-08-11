import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Route protection runs client-side (components/AuthGuard calls the matching
// /me endpoint with `credentials: "include"`), NOT in this middleware.
//
// The API (api.haihuistorage.ro) is now a same-site subdomain of the frontend
// (www.haihuistorage.ro), so its cookies are no longer blocked as third-party.
// But it's still a separate origin, and whether the session cookie reaches this
// edge — which is what a server-side check would need — depends on the cookie's
// Domain attribute: only if the API sets `Domain=.haihuistorage.ro` would the
// frontend origin receive it. Until that's the case, validation stays in the
// browser. This middleware only handles i18n locale routing.
export const proxy = createIntlMiddleware(routing);

export const config = {
  matcher: [
    "/login/:path*",
    "/partner/:path*",
    "/admin/:path*",
    "/cont/:path*",
    "/l",
    "/l/:path*",
    "/booking/:path*",
    "/en/:path*",
  ],
};
