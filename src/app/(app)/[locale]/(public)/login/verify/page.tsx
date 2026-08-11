"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { api, ApiError, isStatus, retryAfterSeconds } from "@/lib/api";
import { formatDuration } from "@/lib/countdown";
import { readPendingBooking } from "@/lib/pendingBooking";
import { Link, useRouter } from "@/i18n/navigation";
import AuthShell from "../../../components/AuthShell";
import Spinner from "../../../components/Spinner";

function VerifyContent() {
  const t = useTranslations("traveler.verify");
  const tShared = useTranslations("shared");
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");
  const [status, setStatus] = useState<"verifying" | "success" | "error">(token ? "verifying" : "error");
  const [error, setError] = useState(token ? "" : t("error"));

  useEffect(() => {
    if (!token) return;

    let cancelled = false;
    api
      .post("/auth/magic-link/verify", { token })
      .then(() => {
        if (cancelled) return;
        setStatus("success");
        // Resume a booking the traveler started before verifying, if any.
        const pending = readPendingBooking();
        router.replace(pending?.location_slug ? `/l/${pending.location_slug}` : "/cont");
      })
      .catch((err) => {
        if (cancelled) return;
        setStatus("error");
        if (isStatus(err, 429)) {
          const secs = retryAfterSeconds(err);
          setError(secs != null ? tShared("rateLimitedTimed", { time: formatDuration(secs) }) : tShared("rateLimited"));
        } else {
          setError(err instanceof ApiError ? err.message : tShared("genericError"));
        }
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <div className="text-center">
      {status === "verifying" && <Spinner label={t("verifying")} />}
      {status === "success" && (
        <p className="m-0 text-[15px]" style={{ color: "var(--go)" }}>
          {t("success")}
        </p>
      )}
      {status === "error" && (
        <>
          <p className="m-0 text-[15px]" style={{ color: "var(--stop)" }}>
            {error}
          </p>
          <Link
            href="/login"
            className="mono mt-4 inline-block text-[13px] font-bold underline"
            style={{ color: "var(--navy)" }}
          >
            {t("retry")}
          </Link>
        </>
      )}
    </div>
  );
}

export default function VerifyPage() {
  return (
    <AuthShell>
      <Suspense
        fallback={
          <p className="m-0 text-center text-[15px]" style={{ color: "var(--ink-soft)" }}>
            ...
          </p>
        }
      >
        <VerifyContent />
      </Suspense>
    </AuthShell>
  );
}
