import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  experimental: {
    // Enables app/global-not-found.tsx — the single 404 for unmatched URLs
    // across our multiple root layouts ((marketing) and (app)/[locale]).
    globalNotFound: true,
  },
};

export default withNextIntl(nextConfig);
