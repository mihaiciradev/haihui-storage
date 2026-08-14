"use client";

import { useLocale } from "next-intl";
import SiteFooter from "@/components/SiteFooter";

/** Locale-aware wrapper so app pages render the shared footer in their language. */
export default function AppFooter() {
  const locale = useLocale();
  return <SiteFooter lang={locale === "en" ? "en" : "ro"} />;
}
