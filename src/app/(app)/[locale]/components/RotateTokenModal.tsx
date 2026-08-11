"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { api, ApiError, isStatus } from "@/lib/api";
import { useRouter } from "@/i18n/navigation";
import VendorQr from "./VendorQr";

/**
 * Rotates a location's login token: confirms, POSTs, then reveals the new token
 * as a fresh QR. The old QR stops working immediately (backend), so we warn.
 */
export default function RotateTokenModal({
  locationId,
  locationName,
  onClose,
}: {
  locationId: string;
  locationName: string;
  onClose: () => void;
}) {
  const t = useTranslations("admin.locations");
  const tShared = useTranslations("shared");
  const router = useRouter();
  const [state, setState] = useState<"confirm" | "rotating" | "done" | "error">("confirm");
  const [token, setToken] = useState("");
  const [error, setError] = useState("");

  async function rotate() {
    setState("rotating");
    try {
      const res = await api.post<{ location_login_token: string }>(
        `/admin/locations/${locationId}/rotate-token`,
      );
      setToken(res.location_login_token);
      setState("done");
    } catch (err) {
      if (isStatus(err, 401)) {
        router.replace("/admin/login");
        return;
      }
      setError(err instanceof ApiError ? err.message : tShared("genericError"));
      setState("error");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(20,25,35,0.45)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-[440px] rounded-2xl border-[1.5px] p-6"
        style={{ background: "var(--surface)", borderColor: "var(--rule)", boxShadow: "var(--shadow)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {state === "done" ? (
          <div>
            <h2 className="grotesk m-0 text-[20px] font-extrabold" style={{ color: "var(--ink)" }}>
              {t("rotateTitle")}
            </h2>
            <p className="m-0 mt-2 text-[13px] font-medium" style={{ color: "var(--stop)" }}>
              {t("rotateWarning")}
            </p>
            <div className="mt-4">
              <VendorQr token={token} />
            </div>
            <button
              type="button"
              onClick={onClose}
              className="grotesk mt-5 w-full rounded-xl px-6 py-3 text-[14px] font-bold text-white"
              style={{ background: "var(--navy)" }}
            >
              {t("close")}
            </button>
          </div>
        ) : (
          <div>
            <h2 className="grotesk m-0 text-[20px] font-extrabold" style={{ color: "var(--ink)" }}>
              {t("rotate")}
            </h2>
            <p className="m-0 mt-2 text-[14px]" style={{ color: "var(--ink-soft)" }}>
              {t("rotateConfirm", { name: locationName })}
            </p>
            {state === "error" && (
              <p className="m-0 mt-3 text-[13px]" style={{ color: "var(--stop)" }}>
                {error}
              </p>
            )}
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="grotesk flex-1 rounded-xl border-[1.5px] px-4 py-2.5 text-[14px] font-bold"
                style={{ borderColor: "var(--rule)", color: "var(--ink)" }}
              >
                {t("cancel")}
              </button>
              <button
                type="button"
                onClick={rotate}
                disabled={state === "rotating"}
                className="grotesk flex-1 rounded-xl px-4 py-2.5 text-[14px] font-bold text-white disabled:opacity-60"
                style={{ background: "var(--navy)" }}
              >
                {state === "rotating" ? t("rotating") : t("rotate")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
