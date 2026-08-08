"use client";

import {
  useState,
  type FormEvent,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { useLocale, useTranslations } from "next-intl";
import { api, ApiError, isStatus, retryAfterSeconds } from "@/lib/api";
import { formatDuration } from "@/lib/countdown";
import { useApiQuery } from "@/lib/useApiQuery";
import { useRouter } from "@/i18n/navigation";
import {
  ITEM_TYPES,
  WEEKDAYS,
  weekdayLabel,
  cityName,
  type City,
  type CreatedLocation,
  type CreateLocationInput,
  type ItemTypeKey,
} from "@/lib/locations";
import FormField from "./FormField";
import SubmitButton from "./SubmitButton";

const fieldClass =
  "rounded-xl border-[1.5px] px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--navy)]";
const fieldStyle = {
  borderColor: "var(--rule)",
  background: "var(--surface)",
  color: "var(--ink)",
} as const;
const labelClass =
  "mono text-[11px] font-bold uppercase tracking-[0.1em]";
const labelStyle = { color: "var(--ink-soft)" } as const;

function TextArea({
  label,
  id,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; id: string }) {
  return (
    <label className="flex flex-col gap-1.5" htmlFor={id}>
      <span className={labelClass} style={labelStyle}>
        {label}
      </span>
      <textarea id={id} className={fieldClass} style={fieldStyle} {...props} />
    </label>
  );
}

function SelectField({
  label,
  id,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label: string; id: string }) {
  return (
    <label className="flex flex-col gap-1.5" htmlFor={id}>
      <span className={labelClass} style={labelStyle}>
        {label}
      </span>
      <select id={id} className={fieldClass} style={fieldStyle} {...props}>
        {children}
      </select>
    </label>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 first:mt-0">
      <h2 className="grotesk m-0 text-[15px] font-extrabold" style={{ color: "var(--ink)" }}>
        {title}
      </h2>
      <div className="mt-4 flex flex-col gap-4">{children}</div>
    </section>
  );
}

type Scalars = {
  name: string;
  city_slug: string;
  address: string;
  lat: string;
  lng: string;
  description_ro: string;
  description_en: string;
  google_maps_url: string;
  google_review_url: string;
  revenue_share_pct: string;
  owner_name: string;
  owner_pin: string;
};

const EMPTY: Scalars = {
  name: "",
  city_slug: "brasov",
  address: "",
  lat: "",
  lng: "",
  description_ro: "",
  description_en: "",
  google_maps_url: "",
  google_review_url: "",
  revenue_share_pct: "40",
  owner_name: "",
  owner_pin: "",
};

function nextUnusedType(rows: { item_type: ItemTypeKey }[]): ItemTypeKey {
  const used = new Set(rows.map((r) => r.item_type));
  return ITEM_TYPES.find((t) => !used.has(t)) ?? "bag";
}

export default function LocationForm({
  onCreated,
}: {
  onCreated: (result: CreatedLocation) => void;
}) {
  const t = useTranslations("admin.form");
  const tItems = useTranslations("common.itemTypes");
  const tShared = useTranslations("shared");
  const locale = useLocale();
  const router = useRouter();
  const cities = useApiQuery<City[]>("/cities");

  const [f, setF] = useState<Scalars>(EMPTY);
  const [items, setItems] = useState<{ item_type: ItemTypeKey; daily_capacity: string }[]>([
    { item_type: "bag", daily_capacity: "20" },
  ]);
  const [useDefaultHours, setUseDefaultHours] = useState(true);
  const [hours, setHours] = useState(() =>
    WEEKDAYS.map((w) => ({ weekday: w as number, open_time: "08:00", close_time: "20:00" })),
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const set =
    (key: keyof Scalars) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setF((prev) => ({ ...prev, [key]: e.target.value }));

  function itemLabel(it: ItemTypeKey) {
    return it === "bag" ? tItems("bag") : it === "trolley" ? tItems("trolley") : tItems("oversized");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const payload: CreateLocationInput = {
      name: f.name.trim(),
      city_slug: f.city_slug.trim(),
      address: f.address.trim(),
      lat: parseFloat(f.lat),
      lng: parseFloat(f.lng),
      item_types: items.map((it) => ({
        item_type: it.item_type,
        daily_capacity: parseInt(it.daily_capacity, 10),
      })),
      owner_name: f.owner_name.trim(),
      owner_pin: f.owner_pin.trim(),
    };
    const pct = parseInt(f.revenue_share_pct, 10);
    if (!Number.isNaN(pct)) payload.revenue_share_pct = pct;
    if (f.description_ro.trim()) payload.description_ro = f.description_ro.trim();
    if (f.description_en.trim()) payload.description_en = f.description_en.trim();
    if (f.google_maps_url.trim()) payload.google_maps_url = f.google_maps_url.trim();
    if (f.google_review_url.trim()) payload.google_review_url = f.google_review_url.trim();
    if (!useDefaultHours) {
      payload.hours = hours.map((h) => ({
        weekday: h.weekday,
        open_time: `${h.open_time}:00`,
        close_time: `${h.close_time}:00`,
      }));
    }

    try {
      const result = await api.post<CreatedLocation>("/admin/locations", payload);
      onCreated(result);
    } catch (err) {
      if (isStatus(err, 401)) {
        router.replace("/admin/login");
        return;
      }
      let msg: string;
      if (isStatus(err, 429)) {
        const secs = retryAfterSeconds(err);
        msg = secs != null ? tShared("rateLimitedTimed", { time: formatDuration(secs) }) : tShared("rateLimited");
      } else {
        msg = err instanceof ApiError ? err.message : tShared("genericError");
      }
      setError(msg);
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {error && (
        <p
          className="m-0 mb-6 rounded-xl px-4 py-3 text-[14px]"
          style={{ background: "var(--stop-tint)", color: "var(--stop)" }}
          role="alert"
        >
          {error}
        </p>
      )}

      <Section title={t("sectionLocation")}>
        <FormField id="name" required maxLength={255} label={t("name")} value={f.name} onChange={set("name")} />
        {cities.state.status === "success" ? (
          <SelectField id="city_slug" label={t("citySlug")} value={f.city_slug} onChange={set("city_slug")}>
            {cities.state.data.map((c) => (
              <option key={c.slug} value={c.slug}>
                {cityName(c, locale)}
              </option>
            ))}
          </SelectField>
        ) : cities.state.status === "loading" ? (
          <SelectField id="city_slug" label={t("citySlug")} value="" disabled>
            <option>{tShared("loading")}</option>
          </SelectField>
        ) : (
          <div>
            <FormField id="city_slug" required label={t("citySlug")} value={f.city_slug} onChange={set("city_slug")} />
            <p className="mt-1.5 text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
              {t("citySlugHint")}
            </p>
          </div>
        )}
        <FormField id="address" required maxLength={500} label={t("address")} value={f.address} onChange={set("address")} />
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField id="lat" type="number" step="any" required label={t("lat")} value={f.lat} onChange={set("lat")} />
          <FormField id="lng" type="number" step="any" required label={t("lng")} value={f.lng} onChange={set("lng")} />
        </div>
      </Section>

      <Section title={`${t("sectionDetails")} · ${t("optional")}`}>
        <TextArea id="description_ro" rows={3} maxLength={4000} label={t("descriptionRo")} value={f.description_ro} onChange={set("description_ro")} />
        <TextArea id="description_en" rows={3} maxLength={4000} label={t("descriptionEn")} value={f.description_en} onChange={set("description_en")} />
        <FormField id="google_maps_url" type="url" maxLength={1000} label={t("googleMaps")} value={f.google_maps_url} onChange={set("google_maps_url")} />
        <FormField id="google_review_url" type="url" maxLength={1000} label={t("googleReview")} value={f.google_review_url} onChange={set("google_review_url")} />
        <FormField id="revenue_share_pct" type="number" min={0} max={100} label={t("revenueShare")} value={f.revenue_share_pct} onChange={set("revenue_share_pct")} />
      </Section>

      <Section title={t("sectionItems")}>
        {items.map((row, idx) => (
          <div key={idx} className="flex items-end gap-3">
            <div className="flex-1">
              <SelectField
                id={`item_type_${idx}`}
                label={t("itemType")}
                value={row.item_type}
                onChange={(e) =>
                  setItems((prev) => prev.map((r, i) => (i === idx ? { ...r, item_type: e.target.value as ItemTypeKey } : r)))
                }
              >
                {ITEM_TYPES.map((it) => (
                  <option key={it} value={it}>
                    {itemLabel(it)}
                  </option>
                ))}
              </SelectField>
            </div>
            <div className="w-[130px]">
              <FormField
                id={`capacity_${idx}`}
                type="number"
                min={1}
                max={1000}
                required
                label={t("capacity")}
                value={row.daily_capacity}
                onChange={(e) =>
                  setItems((prev) => prev.map((r, i) => (i === idx ? { ...r, daily_capacity: e.target.value } : r)))
                }
              />
            </div>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}
              disabled={items.length === 1}
              className="mono mb-3 shrink-0 text-[12px] font-bold underline disabled:opacity-40"
              style={{ color: "var(--stop)" }}
            >
              {t("removeItem")}
            </button>
          </div>
        ))}
        {items.length < ITEM_TYPES.length && (
          <button
            type="button"
            onClick={() => setItems((prev) => [...prev, { item_type: nextUnusedType(prev), daily_capacity: "20" }])}
            className="mono self-start text-[13px] font-bold underline"
            style={{ color: "var(--navy)" }}
          >
            + {t("addItem")}
          </button>
        )}
      </Section>

      <Section title={t("sectionHours")}>
        <label className="flex items-center gap-2.5 text-[14px]" style={{ color: "var(--ink)" }}>
          <input
            type="checkbox"
            checked={useDefaultHours}
            onChange={(e) => setUseDefaultHours(e.target.checked)}
            className="h-4 w-4"
          />
          {t("defaultHours")}
        </label>
        {!useDefaultHours && (
          <div className="flex flex-col gap-2.5">
            {hours.map((h) => (
              <div key={h.weekday} className="grid grid-cols-[1fr_auto_auto] items-center gap-3">
                <span className="text-[14px] capitalize" style={{ color: "var(--ink)" }}>
                  {weekdayLabel(h.weekday, locale)}
                </span>
                <input
                  type="time"
                  aria-label={`${weekdayLabel(h.weekday, locale)} — ${t("open")}`}
                  value={h.open_time}
                  onChange={(e) =>
                    setHours((prev) => prev.map((x) => (x.weekday === h.weekday ? { ...x, open_time: e.target.value } : x)))
                  }
                  className={fieldClass}
                  style={{ ...fieldStyle, padding: "0.4rem 0.6rem" }}
                />
                <input
                  type="time"
                  aria-label={`${weekdayLabel(h.weekday, locale)} — ${t("close")}`}
                  value={h.close_time}
                  onChange={(e) =>
                    setHours((prev) => prev.map((x) => (x.weekday === h.weekday ? { ...x, close_time: e.target.value } : x)))
                  }
                  className={fieldClass}
                  style={{ ...fieldStyle, padding: "0.4rem 0.6rem" }}
                />
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section title={t("sectionOwner")}>
        <FormField id="owner_name" required maxLength={255} label={t("ownerName")} value={f.owner_name} onChange={set("owner_name")} />
        <FormField
          id="owner_pin"
          required
          inputMode="numeric"
          pattern="\d{4,6}"
          maxLength={6}
          label={t("ownerPin")}
          value={f.owner_pin}
          onChange={set("owner_pin")}
        />
      </Section>

      <div className="mt-8">
        <SubmitButton loading={submitting}>{submitting ? t("submitting") : t("submit")}</SubmitButton>
      </div>
    </form>
  );
}
