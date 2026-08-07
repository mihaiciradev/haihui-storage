"use client";

import { useState, FormEvent } from "react";
import { useTranslations } from "next-intl";
import { api, ApiError, isStatus, retryAfterSeconds } from "@/lib/api";
import { formatDuration } from "@/lib/countdown";
import AuthShell from "../../components/AuthShell";
import FormField from "../../components/FormField";
import SubmitButton from "../../components/SubmitButton";

export default function LoginPage() {
  const t = useTranslations("traveler.login");
  const tShared = useTranslations("shared");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await api.post("/auth/magic-link", { email });
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      if (isStatus(err, 429)) {
        const secs = retryAfterSeconds(err);
        setError(secs != null ? tShared("rateLimitedTimed", { time: formatDuration(secs) }) : tShared("rateLimited"));
      } else {
        setError(err instanceof ApiError ? err.message : tShared("genericError"));
      }
    }
  }

  if (status === "sent") {
    return (
      <AuthShell>
        <div className="text-center">
          <h1 className="grotesk m-0 text-[22px] font-extrabold" style={{ color: "var(--ink)" }}>
            {t("sentTitle")}
          </h1>
          <p className="m-0 mt-2 text-[14.5px]" style={{ color: "var(--ink-soft)" }}>
            {t("sentBody")}
          </p>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <span
        className="mono inline-block rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]"
        style={{ background: "var(--brass-tint)", color: "var(--brass-deep)" }}
      >
        {t("eyebrow")}
      </span>
      <h1 className="grotesk m-0 mt-4 text-[24px] font-extrabold" style={{ color: "var(--ink)" }}>
        {t("title")}
      </h1>
      <p className="m-0 mt-1.5 text-[14px]" style={{ color: "var(--ink-soft)" }}>
        {t("subtitle")}
      </p>
      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
        <FormField
          id="email"
          type="email"
          required
          autoComplete="email"
          label={t("emailLabel")}
          placeholder={t("emailPlaceholder")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={status === "error" ? error : undefined}
        />
        <SubmitButton loading={status === "loading"}>{t("submit")}</SubmitButton>
      </form>
    </AuthShell>
  );
}
