"use client";

import { Suspense, useEffect, useMemo, useState, type FormEvent } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { api, ApiError, isStatus, retryAfterSeconds } from "@/lib/api";
import { formatDuration } from "@/lib/countdown";
import { useApiQuery } from "@/lib/useApiQuery";
import { Link, useRouter } from "@/i18n/navigation";
import {
  clearPendingBooking,
  readPendingBooking,
  savePendingBooking,
} from "@/lib/pendingBooking";
import {
  formatDate,
  formatRon,
  isoPlusDays,
  localizedCityName,
  localizedDescription,
  nightsBetween,
  parseItemsQuery,
  shortTime,
  todayISO,
  weekdayLabel,
  WEEKDAYS,
  type CreateBookingInput,
  type CreatedBooking,
  type PublicLocation,
} from "@/lib/locations";
import PublicShell from "../../../components/PublicShell";
import Spinner from "../../../components/Spinner";
import FormField from "../../../components/FormField";
import SubmitButton from "../../../components/SubmitButton";

type Phase = "form" | "sent" | "booking";

function BookingForm({ loc }: { loc: PublicLocation }) {
  const t = useTranslations("book.form");
  const tSearch = useTranslations("book.search");
  const tShared = useTranslations("shared");
  const tItems = useTranslations("common.itemTypes");
  const locale = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();

  const me = useApiQuery<{ email: string }>("/auth/me");
  const loggedIn = me.state.status === "success";
  const meEmail = me.state.status === "success" ? me.state.data.email : "";

  const [date, setDate] = useState(todayISO());
  const [pickup, setPickup] = useState("");
  const [qty, setQty] = useState<Record<string, number>>({});
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [phase, setPhase] = useState<Phase>("form");
  const [forceVerify, setForceVerify] = useState(false);
  const [error, setError] = useState("");
  const [resumed, setResumed] = useState(false);

  const itemLabel = (it: string) =>
    it === "bag" ? tItems("bag") : it === "trolley" ? tItems("trolley") : it === "oversized" ? tItems("oversized") : it;

  const showEmail = !loggedIn || forceVerify;

  const nights = nightsBetween(date, pickup);
  const total = useMemo(
    () => loc.item_types.reduce((sum, it) => sum + (qty[it.item_type] ?? 0) * it.price_ron, 0) * nights,
    [loc.item_types, qty, nights],
  );

  // Pre-fill from the search selection carried in the URL, or from a pending
  // booking (traveler returning after verifying their email).
  useEffect(() => {
    const urlItems = parseItemsQuery(searchParams.getAll("items"));
    const urlDate = searchParams.get("storage_date");
    if (urlItems.length > 0 || urlDate) {
      if (urlDate) setDate(urlDate);
      const urlPickup = searchParams.get("pickup_date");
      if (urlPickup) setPickup(urlPickup);
      if (urlItems.length > 0) {
        const next: Record<string, number> = {};
        urlItems.forEach((i) => {
          next[i.item_type] = i.qty;
        });
        setQty(next);
      }
      return;
    }
    const pending = readPendingBooking();
    if (pending && pending.location_slug === loc.slug) {
      setDate(pending.storage_date);
      if (pending.pickup_date) setPickup(pending.pickup_date);
      setPhone(pending.guest_phone);
      const next: Record<string, number> = {};
      pending.items.forEach((i) => {
        next[i.item_type] = i.qty;
      });
      setQty(next);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc.slug]);

  function mapError(err: unknown): string {
    if (isStatus(err, 429)) {
      const secs = retryAfterSeconds(err);
      return secs != null ? tShared("rateLimitedTimed", { time: formatDuration(secs) }) : tShared("rateLimited");
    }
    return err instanceof ApiError ? err.message : tShared("genericError");
  }

  async function completeBooking(payload: CreateBookingInput) {
    setPhase("booking");
    setError("");
    try {
      const res = await api.post<CreatedBooking>("/bookings", payload);
      clearPendingBooking();
      router.push(`/booking/${res.booking_token}`);
    } catch (err) {
      if (isStatus(err, 401)) {
        // Session gone — fall back to email verification.
        setForceVerify(true);
        setPhase("form");
        setError("");
        return;
      }
      clearPendingBooking();
      setPhase("form");
      setError(mapError(err));
    }
  }

  // Once signed in with a matching pending booking, finish it automatically.
  useEffect(() => {
    if (me.state.status !== "success" || resumed) return;
    const pending = readPendingBooking();
    if (pending && pending.location_slug === loc.slug) {
      setResumed(true);
      completeBooking(pending);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me.state.status]);

  function buildPayload(): CreateBookingInput {
    const items = loc.item_types
      .filter((it) => (qty[it.item_type] ?? 0) > 0)
      .map((it) => ({ item_type: it.item_type, qty: qty[it.item_type] ?? 0 }));
    const payload: CreateBookingInput = {
      location_slug: loc.slug,
      storage_date: date,
      items,
      guest_phone: phone.trim(),
      locale,
    };
    if (pickup && pickup > date) payload.pickup_date = pickup;
    const source = searchParams.get("source");
    const utmSource = searchParams.get("utm_source");
    const utmMedium = searchParams.get("utm_medium");
    const utmCampaign = searchParams.get("utm_campaign");
    if (source) payload.source = source;
    if (utmSource) payload.utm_source = utmSource;
    if (utmMedium) payload.utm_medium = utmMedium;
    if (utmCampaign) payload.utm_campaign = utmCampaign;
    return payload;
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const payload = buildPayload();
    if (payload.items.length === 0) {
      setError(t("emptyItems"));
      return;
    }
    setError("");

    if (loggedIn && !forceVerify) {
      completeBooking(payload);
      return;
    }

    // Not signed in: stash the booking, send a magic link, resume after verify.
    if (!email.trim()) {
      setError(t("needEmail"));
      return;
    }
    savePendingBooking(payload);
    setPhase("sent");
    try {
      await api.post("/auth/magic-link", { email: email.trim() });
    } catch (err) {
      setPhase("form");
      setError(mapError(err));
    }
  }

  if (phase === "booking") {
    return (
      <div className="rounded-2xl border-[1.5px] p-6" style={{ borderColor: "var(--rule)", background: "var(--surface)" }}>
        <Spinner label={t("completing")} />
      </div>
    );
  }

  if (phase === "sent") {
    return (
      <div
        className="rounded-2xl border-[1.5px] p-7 text-center"
        style={{ borderColor: "var(--rule)", background: "var(--surface)", boxShadow: "var(--shadow)" }}
      >
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: "var(--navy-tint)", color: "var(--navy)" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
            <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
            <path d="M3.5 7 12 13l8.5-6" stroke="currentColor" strokeWidth="1.7" />
          </svg>
        </span>
        <h2 className="grotesk m-0 mt-4 text-[20px] font-extrabold" style={{ color: "var(--ink)" }}>
          {t("sentTitle")}
        </h2>
        <p className="m-0 mt-2 text-[14px]" style={{ color: "var(--ink-soft)" }}>
          {t("sentBody", { email: email.trim() })}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="rounded-2xl border-[1.5px] p-6"
      style={{ borderColor: "var(--rule)", background: "var(--surface)", boxShadow: "var(--shadow)" }}
    >
      <h2 className="grotesk m-0 text-[20px] font-extrabold" style={{ color: "var(--ink)" }}>
        {t("title")}
      </h2>

      <div className="mt-5 flex flex-col gap-5">
        <div>
          <div className="grid grid-cols-2 gap-4">
            <FormField
              id="storage_date"
              type="date"
              required
              min={todayISO()}
              max={isoPlusDays(31)}
              label={t("dropoff")}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (pickup && pickup < e.target.value) setPickup("");
              }}
            />
            <FormField
              id="pickup_date"
              type="date"
              min={date}
              max={isoPlusDays(31)}
              label={t("pickupLabel")}
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
            />
          </div>
          <p className="mono m-0 mt-1.5 text-[11.5px]" style={{ color: "var(--ink-soft)" }}>
            {t("sameDayHint")}
          </p>
        </div>

        <div>
          <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
            {t("itemsLabel")}
          </span>
          <div className="mt-2 flex flex-col gap-2.5">
            {loc.item_types.map((it) => {
              const q = qty[it.item_type] ?? 0;
              return (
                <div
                  key={it.item_type}
                  className="flex items-center justify-between rounded-xl border-[1.5px] px-4 py-2.5"
                  style={{ borderColor: "var(--rule)" }}
                >
                  <div>
                    <span className="text-[14.5px]" style={{ color: "var(--ink)" }}>
                      {itemLabel(it.item_type)}
                    </span>
                    <span className="mono ml-2 text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
                      {formatRon(it.price_ron, locale)} {t("perDay")}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label="-"
                      onClick={() => setQty((p) => ({ ...p, [it.item_type]: Math.max(0, q - 1) }))}
                      disabled={q === 0}
                      className="grotesk flex h-8 w-8 items-center justify-center rounded-lg border-[1.5px] text-[18px] font-bold disabled:opacity-40"
                      style={{ borderColor: "var(--rule)", color: "var(--navy)" }}
                    >
                      −
                    </button>
                    <span className="mono w-5 text-center text-[15px] font-bold" style={{ color: "var(--ink)" }}>
                      {q}
                    </span>
                    <button
                      type="button"
                      aria-label="+"
                      onClick={() => setQty((p) => ({ ...p, [it.item_type]: Math.min(it.daily_capacity, q + 1) }))}
                      disabled={q >= it.daily_capacity}
                      className="grotesk flex h-8 w-8 items-center justify-center rounded-lg border-[1.5px] text-[18px] font-bold disabled:opacity-40"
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

        <FormField
          id="guest_phone"
          type="tel"
          required
          autoComplete="tel"
          label={t("phoneLabel")}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {showEmail ? (
          <FormField
            id="guest_email"
            type="email"
            required
            autoComplete="email"
            label={t("emailLabel")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        ) : (
          <p className="mono m-0 text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
            {t("loggedInAs", { email: meEmail })}
          </p>
        )}

        <div className="flex items-center justify-between border-t pt-4" style={{ borderColor: "var(--rule)" }}>
          <div className="flex flex-col">
            <span className="grotesk text-[15px] font-bold" style={{ color: "var(--ink)" }}>
              {t("totalLabel")}
            </span>
            {nights > 1 && (
              <span className="mono text-[12px]" style={{ color: "var(--ink-soft)" }}>
                {formatDate(date, locale)} → {formatDate(pickup, locale)} · {tSearch("days", { count: nights })}
              </span>
            )}
          </div>
          <span className="grotesk text-[22px] font-extrabold" style={{ color: "var(--navy)" }}>
            {formatRon(total, locale)}
          </span>
        </div>

        {error && (
          <p className="m-0 text-[14px]" role="alert" style={{ color: "var(--stop)" }}>
            {error}
          </p>
        )}

        <SubmitButton>{t("submit")}</SubmitButton>

        <p className="m-0 text-center text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
          {showEmail ? t("verifyNote") : t("note")}
        </p>
      </div>
    </form>
  );
}

function LocationDetail() {
  const t = useTranslations("book.location");
  const locale = useLocale();
  const params = useParams<{ slug: string }>();
  const { state } = useApiQuery<PublicLocation>(`/locations/${params.slug}`);

  if (state.status === "loading") return <Spinner />;

  if (state.status === "error") {
    const msg = isStatus(state.error, 404) ? t("notFound") : t("loadError");
    return (
      <div>
        <Link href="/l" className="mono text-[12.5px] font-bold uppercase tracking-[0.08em]" style={{ color: "var(--ink-soft)" }}>
          ← {t("back")}
        </Link>
        <p className="mt-6 text-[15px]" style={{ color: "var(--stop)" }}>
          {msg}
        </p>
      </div>
    );
  }

  const loc = state.data;
  const description = localizedDescription(loc, locale);
  const hoursByDay = new Map(loc.hours.map((h) => [h.weekday, h]));

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
      <div>
        <Link href="/l" className="mono text-[12.5px] font-bold uppercase tracking-[0.08em]" style={{ color: "var(--ink-soft)" }}>
          ← {t("back")}
        </Link>
        <h1 className="grotesk m-0 mt-3 text-[28px] font-extrabold" style={{ color: "var(--ink)" }}>
          {loc.name}
        </h1>
        <p className="m-0 mt-1 text-[15px]" style={{ color: "var(--ink-soft)" }}>
          {loc.address} · {localizedCityName(loc, locale)}
        </p>

        {description && (
          <p className="m-0 mt-4 text-[14.5px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            {description}
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-4">
          {loc.google_maps_url && (
            <a href={loc.google_maps_url} target="_blank" rel="noopener noreferrer" className="mono text-[13px] font-bold underline" style={{ color: "var(--navy)" }}>
              {t("viewMap")}
            </a>
          )}
          {loc.google_review_url && (
            <a href={loc.google_review_url} target="_blank" rel="noopener noreferrer" className="mono text-[13px] font-bold underline" style={{ color: "var(--navy)" }}>
              {t("viewReviews")}
            </a>
          )}
        </div>

        <div className="mt-6">
          <span className="mono text-[11px] font-bold uppercase tracking-[0.1em]" style={{ color: "var(--ink-soft)" }}>
            {t("hoursLabel")}
          </span>
          <ul className="m-0 mt-2 flex flex-col gap-1 p-0" style={{ listStyle: "none" }}>
            {WEEKDAYS.map((w) => {
              const h = hoursByDay.get(w);
              return (
                <li key={w} className="flex justify-between gap-4 text-[13.5px]">
                  <span className="capitalize" style={{ color: "var(--ink)" }}>
                    {weekdayLabel(w, locale)}
                  </span>
                  <span className="mono" style={{ color: h ? "var(--ink)" : "var(--ink-soft)" }}>
                    {h ? `${shortTime(h.open_time)}–${shortTime(h.close_time)}` : t("closed")}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <BookingForm loc={loc} />
    </div>
  );
}

export default function LocationPage() {
  return (
    <PublicShell>
      <Suspense fallback={<Spinner />}>
        <LocationDetail />
      </Suspense>
    </PublicShell>
  );
}
