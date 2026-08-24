"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { api, ApiError, isStatus } from "@/lib/api";
import { useApiQuery } from "@/lib/useApiQuery";
import type { LocationPhoto } from "@/lib/locations";
import Spinner from "./Spinner";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
const MAX_PHOTOS = 12;

/**
 * Manage a location's photos. Shared by the owner panel
 * (basePath="/partner/location/photos") and the admin per-shop page
 * (basePath="/admin/locations/{id}/photos") — list + upload + delete.
 */
export default function LocationPhotos({ basePath }: { basePath: string }) {
  const t = useTranslations("photos");
  const { state, reload } = useApiQuery<LocationPhoto[]>(basePath);
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);
  const [error, setError] = useState("");

  const photos = state.status === "success" ? state.data : [];
  const atCap = photos.length >= MAX_PHOTOS;

  async function onPickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!ACCEPTED.includes(file.type) || file.size > 8 * 1024 * 1024) {
      setError(t("uploadError"));
      return;
    }
    setUploading(true);
    setError("");
    const form = new FormData();
    form.append("photo", file);
    try {
      await api.upload<LocationPhoto>(basePath, form);
      reload();
    } catch (err) {
      if (isStatus(err, 503)) setError(t("unavailable"));
      else if (isStatus(err, 400)) setError(atCap ? t("full") : t("uploadError"));
      else setError(err instanceof ApiError ? err.message : t("uploadError"));
    } finally {
      setUploading(false);
    }
  }

  async function remove(key: string) {
    setRemoving(key);
    setError("");
    try {
      await api.del(`${basePath}/${encodeURIComponent(key)}`);
      reload();
    } catch {
      setError(t("removeError"));
    } finally {
      setRemoving(null);
    }
  }

  return (
    <div>
      <h3 className="grotesk m-0 text-[17px] font-extrabold" style={{ color: "var(--ink)" }}>
        {t("title")}
      </h3>
      <p className="m-0 mt-1 text-[13.5px]" style={{ color: "var(--ink-soft)" }}>
        {t("subtitle")}
      </p>

      <div className="mt-4">
        {state.status === "loading" && <Spinner />}
        {state.status === "error" && (
          <p className="m-0 text-[14px]" style={{ color: "var(--stop)" }}>
            {t("loadError")}
          </p>
        )}
        {state.status === "success" && photos.length === 0 && (
          <p className="m-0 text-[14px]" style={{ color: "var(--ink-soft)" }}>
            {t("empty")}
          </p>
        )}
        {photos.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {photos.map((p) => (
              <div
                key={p.key}
                className="group relative overflow-hidden rounded-xl border-[1.5px]"
                style={{ borderColor: "var(--rule)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <button
                  type="button"
                  onClick={() => remove(p.key)}
                  disabled={removing === p.key}
                  className="mono absolute right-2 top-2 rounded-lg px-2.5 py-1 text-[11px] font-bold text-white disabled:opacity-50"
                  style={{ background: "rgba(20,25,35,0.72)" }}
                >
                  {t("remove")}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4">
        <input
          ref={fileRef}
          type="file"
          accept={ACCEPTED.join(",")}
          onChange={onPickFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading || atCap}
          className="grotesk rounded-lg px-5 py-2.5 text-[14px] font-bold text-white disabled:opacity-50"
          style={{ background: "var(--navy)" }}
        >
          {uploading ? t("uploading") : t("add")}
        </button>
        {atCap && (
          <span className="mono ml-3 text-[12.5px]" style={{ color: "var(--ink-soft)" }}>
            {t("full")}
          </span>
        )}
        {error && (
          <p className="m-0 mt-3 text-[13px]" role="alert" style={{ color: "var(--stop)" }}>
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
