"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useApiQuery } from "@/lib/useApiQuery";
import {
  formatRon,
  localizedCityName,
  type City,
  type PublicLocationSummary,
} from "@/lib/locations";
import PublicShell from "../../components/PublicShell";
import Spinner from "../../components/Spinner";

function Browse() {
  const t = useTranslations("book.browse");
  const locale = useLocale();
  const [city, setCity] = useState("");
  const cities = useApiQuery<City[]>("/cities");
  const { state } = useApiQuery<PublicLocationSummary[]>(
    city ? `/locations?city=${encodeURIComponent(city)}` : "/locations",
  );

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="grotesk m-0 text-[28px] font-extrabold" style={{ color: "var(--ink)" }}>
            {t("title")}
          </h1>
          <p className="m-0 mt-1.5 text-[15px]" style={{ color: "var(--ink-soft)" }}>
            {t("subtitle")}
          </p>
        </div>
        {cities.state.status === "success" && cities.state.data.length > 0 && (
          <select
            aria-label={t("title")}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-xl border-[1.5px] px-4 py-2.5 text-[14px] outline-none focus:border-[var(--navy)]"
            style={{ borderColor: "var(--rule)", background: "var(--surface)", color: "var(--ink)" }}
          >
            <option value="">{t("cityAll")}</option>
            {cities.state.data.map((c) => (
              <option key={c.slug} value={c.slug}>
                {locale === "en" ? c.name_en : c.name_ro}
              </option>
            ))}
          </select>
        )}
      </div>

      {state.status === "loading" && (
        <div className="mt-10">
          <Spinner />
        </div>
      )}

      {state.status === "error" && (
        <p className="mt-10 text-[15px]" style={{ color: "var(--stop)" }}>
          {t("loadError")}
        </p>
      )}

      {state.status === "success" && state.data.length === 0 && (
        <p className="mt-10 text-[15px]" style={{ color: "var(--ink-soft)" }}>
          {t("empty")}
        </p>
      )}

      {state.status === "success" && state.data.length > 0 && (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {state.data.map((loc) => (
            <Link
              key={loc.id}
              href={`/l/${loc.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border-[1.5px] transition-transform hover:-translate-y-1"
              style={{ borderColor: "var(--rule)", background: "var(--surface)", boxShadow: "var(--shadow)" }}
            >
              <div
                className="flex h-32 items-center justify-center"
                style={{ background: "var(--navy-tint)" }}
              >
                {loc.photos[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={loc.photos[0]} alt={loc.name} className="h-full w-full object-cover" loading="lazy" />
                ) : (
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden style={{ color: "var(--navy)" }}>
                    <rect x="4.5" y="8" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-1 p-4">
                <b className="grotesk text-[16px]" style={{ color: "var(--ink)" }}>
                  {loc.name}
                </b>
                <span className="text-[13.5px]" style={{ color: "var(--ink-soft)" }}>
                  {localizedCityName(loc, locale)}
                </span>
                <span className="mono mt-1 text-[13px] font-bold" style={{ color: "var(--brass-deep)" }}>
                  {t("from")} {formatRon(loc.from_price_ron, locale)} {t("perDay")}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function BrowsePage() {
  return (
    <PublicShell>
      <Browse />
    </PublicShell>
  );
}
