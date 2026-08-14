"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { api } from "@/lib/api";
import { useApiQuery } from "@/lib/useApiQuery";
import {
  formatRon,
  isoPlusDays,
  itemsToQuery,
  ITEM_TYPES,
  localizedCityName,
  todayISO,
  type City,
  type LocationSearchResult,
  type PublicLocationSummary,
} from "@/lib/locations";
import PublicShell from "../../components/PublicShell";
import Spinner from "../../components/Spinner";

function LuggageIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden style={{ color: "var(--navy)" }}>
      <rect x="4.5" y="8" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/** Build the /l/[slug] href carrying the search selection so nothing is re-asked. */
function bookHref(slug: string, storageDate: string, pickup: string, qty: Record<string, number>): string {
  const p = new URLSearchParams();
  p.set("storage_date", storageDate);
  if (pickup && pickup > storageDate) p.set("pickup_date", pickup);
  itemsToQuery(qty).forEach((v) => p.append("items", v));
  return `/l/${slug}?${p.toString()}`;
}

function SearchResultCard({
  loc,
  href,
  nightsLabel,
}: {
  loc: LocationSearchResult;
  href: string;
  nightsLabel: string;
}) {
  const locale = useLocale();
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-2xl border-[1.5px] transition-transform hover:-translate-y-1"
      style={{ borderColor: "var(--rule)", background: "var(--surface)", boxShadow: "var(--shadow)" }}
    >
      <div className="flex h-32 items-center justify-center" style={{ background: "var(--navy-tint)" }}>
        {loc.photos[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={loc.photos[0]} alt={loc.name} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <LuggageIcon />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <b className="grotesk text-[16px]" style={{ color: "var(--ink)" }}>
          {loc.name}
        </b>
        <span className="text-[13.5px]" style={{ color: "var(--ink-soft)" }}>
          {loc.address} · {localizedCityName(loc, locale)}
        </span>
        <div className="mt-2 flex items-baseline justify-between">
          <span className="grotesk text-[19px] font-extrabold" style={{ color: "var(--navy)" }}>
            {formatRon(loc.total_price_ron, locale)}
          </span>
          <span className="mono text-[12px]" style={{ color: "var(--ink-soft)" }}>
            {nightsLabel}
          </span>
        </div>
      </div>
    </Link>
  );
}

function BrowseCard({ loc }: { loc: PublicLocationSummary }) {
  const t = useTranslations("book.browse");
  const locale = useLocale();
  return (
    <Link
      href={`/l/${loc.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border-[1.5px] transition-transform hover:-translate-y-1"
      style={{ borderColor: "var(--rule)", background: "var(--surface)", boxShadow: "var(--shadow)" }}
    >
      <div className="flex h-32 items-center justify-center" style={{ background: "var(--navy-tint)" }}>
        {loc.photos[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={loc.photos[0]} alt={loc.name} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <LuggageIcon />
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
  );
}

function Search() {
  const t = useTranslations("book.search");
  const tBrowse = useTranslations("book.browse");
  const tItems = useTranslations("common.itemTypes");
  const locale = useLocale();

  const cities = useApiQuery<City[]>("/cities");
  const browse = useApiQuery<PublicLocationSummary[]>("/locations");

  const [city, setCity] = useState("");
  const [qty, setQty] = useState<Record<string, number>>({});
  const [dropoff, setDropoff] = useState(todayISO());
  const [pickup, setPickup] = useState("");

  const [results, setResults] = useState<LocationSearchResult[] | null>(null);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");

  const itemLabel = (it: string) =>
    it === "bag" ? tItems("bag") : it === "trolley" ? tItems("trolley") : it === "oversized" ? tItems("oversized") : it;
  const totalQty = Object.values(qty).reduce((s, n) => s + n, 0);

  async function runSearch(e: FormEvent) {
    e.preventDefault();
    if (totalQty === 0) {
      setError(t("needItems"));
      return;
    }
    setError("");
    setSearching(true);
    const p = new URLSearchParams();
    p.set("storage_date", dropoff);
    if (pickup && pickup > dropoff) p.set("pickup_date", pickup);
    if (city) p.set("city", city);
    itemsToQuery(qty).forEach((v) => p.append("items", v));
    try {
      const data = await api.get<LocationSearchResult[]>(`/locations/search?${p.toString()}`);
      setResults(data);
    } catch {
      setError(t("loadError"));
      setResults(null);
    } finally {
      setSearching(false);
    }
  }

  return (
    <div>
      <h1 className="grotesk m-0 text-[28px] font-extrabold" style={{ color: "var(--ink)" }}>
        {t("title")}
      </h1>
      <p className="m-0 mt-1.5 text-[15px]" style={{ color: "var(--ink-soft)" }}>
        {t("subtitle")}
      </p>

      <form
        onSubmit={runSearch}
        className="mt-6 rounded-2xl border-[1.5px] p-5 sm:p-6"
        style={{ borderColor: "var(--rule)", background: "var(--surface)", boxShadow: "var(--shadow)" }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
              {t("cityLabel")}
            </span>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-xl border-[1.5px] px-4 py-2.5 text-[14px] outline-none focus:border-[var(--navy)]"
              style={{ borderColor: "var(--rule)", background: "var(--surface)", color: "var(--ink)" }}
            >
              <option value="">{t("cityAll")}</option>
              {cities.state.status === "success" &&
                cities.state.data.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {locale === "en" ? c.name_en : c.name_ro}
                  </option>
                ))}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
                {t("dropoffLabel")}
              </span>
              <input
                type="date"
                required
                min={todayISO()}
                max={isoPlusDays(31)}
                value={dropoff}
                onChange={(e) => {
                  setDropoff(e.target.value);
                  if (pickup && pickup < e.target.value) setPickup("");
                }}
                className="rounded-xl border-[1.5px] px-3 py-2.5 text-[14px] outline-none focus:border-[var(--navy)]"
                style={{ borderColor: "var(--rule)", background: "var(--surface)", color: "var(--ink)" }}
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
                {t("pickupLabel")}
              </span>
              <input
                type="date"
                min={dropoff}
                max={isoPlusDays(31)}
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="rounded-xl border-[1.5px] px-3 py-2.5 text-[14px] outline-none focus:border-[var(--navy)]"
                style={{ borderColor: "var(--rule)", background: "var(--surface)", color: "var(--ink)" }}
              />
            </label>
          </div>
        </div>

        <div className="mt-5">
          <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
            {t("itemsLabel")}
          </span>
          <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
            {ITEM_TYPES.map((it) => {
              const q = qty[it] ?? 0;
              return (
                <div
                  key={it}
                  className="flex items-center justify-between rounded-xl border-[1.5px] px-3.5 py-2.5"
                  style={{ borderColor: "var(--rule)" }}
                >
                  <span className="text-[14px]" style={{ color: "var(--ink)" }}>
                    {itemLabel(it)}
                  </span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      aria-label={`- ${itemLabel(it)}`}
                      onClick={() => setQty((prev) => ({ ...prev, [it]: Math.max(0, q - 1) }))}
                      disabled={q === 0}
                      className="grotesk flex h-7 w-7 items-center justify-center rounded-lg border-[1.5px] text-[17px] font-bold disabled:opacity-40"
                      style={{ borderColor: "var(--rule)", color: "var(--navy)" }}
                    >
                      −
                    </button>
                    <span className="mono w-4 text-center text-[15px] font-bold" style={{ color: "var(--ink)" }}>
                      {q}
                    </span>
                    <button
                      type="button"
                      aria-label={`+ ${itemLabel(it)}`}
                      onClick={() => setQty((prev) => ({ ...prev, [it]: Math.min(20, q + 1) }))}
                      disabled={q >= 20}
                      className="grotesk flex h-7 w-7 items-center justify-center rounded-lg border-[1.5px] text-[17px] font-bold disabled:opacity-40"
                      style={{ borderColor: "var(--rule)", color: "var(--navy)" }}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {error && (
          <p className="m-0 mt-4 text-[14px]" role="alert" style={{ color: "var(--stop)" }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={searching}
          className="grotesk mt-5 w-full rounded-xl px-5 py-3 text-[15px] font-bold text-white disabled:opacity-60"
          style={{ background: "var(--navy)" }}
        >
          {t("submit")}
        </button>
      </form>

      {searching && (
        <div className="mt-10">
          <Spinner />
        </div>
      )}

      {!searching && results !== null && (
        <div className="mt-8">
          <h2 className="grotesk m-0 text-[19px] font-extrabold" style={{ color: "var(--ink)" }}>
            {t("resultsTitle")}
          </h2>
          {results.length === 0 ? (
            <p className="mt-4 text-[15px]" style={{ color: "var(--ink-soft)" }}>
              {t("resultsEmpty")}
            </p>
          ) : (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((loc) => (
                <SearchResultCard
                  key={loc.id}
                  loc={loc}
                  href={bookHref(loc.slug, dropoff, pickup, qty)}
                  nightsLabel={t("days", { count: loc.nights })}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {!searching && results === null && (
        <div className="mt-10">
          {browse.state.status === "loading" && <Spinner />}
          {browse.state.status === "error" && (
            <p className="text-[15px]" style={{ color: "var(--stop)" }}>
              {tBrowse("loadError")}
            </p>
          )}
          {browse.state.status === "success" && browse.state.data.length > 0 && (
            <>
              <h2 className="grotesk m-0 text-[19px] font-extrabold" style={{ color: "var(--ink)" }}>
                {tBrowse("title")}
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {browse.state.data.map((loc) => (
                  <BrowseCard key={loc.id} loc={loc} />
                ))}
              </div>
            </>
          )}
          {browse.state.status === "success" && browse.state.data.length === 0 && (
            <p className="text-[15px]" style={{ color: "var(--ink-soft)" }}>
              {tBrowse("empty")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default function BrowsePage() {
  return (
    <PublicShell>
      <Search />
    </PublicShell>
  );
}
