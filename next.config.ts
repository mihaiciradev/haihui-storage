import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  experimental: {
    // Enables app/global-not-found.tsx — the single 404 for unmatched URLs
    // across our multiple root layouts ((marketing) and (app)/[locale]).
    globalNotFound: true,
  },
  async redirects() {
    return [
      // The magic-link email points travelers at /auth/verify?token=…, but our
      // verify page lives at /login/verify. Map one to the other so emailed
      // links resolve (the ?token query is forwarded automatically).
      { source: "/auth/verify", destination: "/login/verify", permanent: false },
    ];
  },
};

export default withNextIntl(nextConfig);
