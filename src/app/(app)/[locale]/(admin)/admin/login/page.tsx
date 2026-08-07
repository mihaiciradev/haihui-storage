"use client";

import { useState, FormEvent } from "react";
import { useTranslations } from "next-intl";
import {
  api,
  ApiError,
  isStatus,
  errorDetail,
  retryAfterSeconds,
  retryTargetMs,
} from "@/lib/api";
import { useCountdown, formatDuration } from "@/lib/countdown";
import { useRouter } from "@/i18n/navigation";
import AuthShell from "../../../components/AuthShell";
import FormField from "../../../components/FormField";
import SubmitButton from "../../../components/SubmitButton";

type Step =
  | { name: "credentials"; loading: boolean; error?: string }
  | { name: "totp"; loading: boolean; error?: string; lockedUntilMs?: number | null };

export default function AdminLoginPage() {
  const t = useTranslations("admin");
  const tShared = useTranslations("shared");
  const router = useRouter();
  const [step, setStep] = useState<Step>({ name: "credentials", loading: false });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const lockTarget =
    step.name === "totp" ? step.lockedUntilMs ?? null : null;
  const lockRemaining = useCountdown(lockTarget);

  function rateLimitMessage(err: unknown): string {
    const secs = retryAfterSeconds(err);
    return secs != null
      ? tShared("rateLimitedTimed", { time: formatDuration(secs) })
      : tShared("rateLimited");
  }

  async function handleCredentials(e: FormEvent) {
    e.preventDefault();
    setStep({ name: "credentials", loading: true });
    try {
      await api.post<{ status: string }>("/admin/auth/login", { email, password });
      setStep({ name: "totp", loading: false });
    } catch (err) {
      let error: string;
      if (isStatus(err, 429)) error = rateLimitMessage(err);
      else if (isStatus(err, 401)) error = t("login.error");
      else error = err instanceof ApiError ? err.message : tShared("genericError");
      setStep({ name: "credentials", loading: false, error });
    }
  }

  async function handleTotp(e: FormEvent) {
    e.preventDefault();
    setStep({ name: "totp", loading: true });
    try {
      await api.post("/admin/auth/totp/verify", { code });
      router.replace("/admin");
    } catch (err) {
      if (isStatus(err, 423)) {
        setStep({ name: "totp", loading: false, lockedUntilMs: retryTargetMs(err) });
      } else if (isStatus(err, 401) && errorDetail(err)?.reason === "pending_expired") {
        // Pending 2FA window elapsed — send them back to re-enter credentials.
        setCode("");
        setStep({ name: "credentials", loading: false, error: t("login.expired") });
      } else {
        let error: string;
        if (isStatus(err, 429)) error = rateLimitMessage(err);
        else if (isStatus(err, 401)) error = t("totp.error");
        else error = err instanceof ApiError ? err.message : tShared("genericError");
        setStep({ name: "totp", loading: false, error });
      }
    }
  }

  // Manual escape hatch from the TOTP step. Email/password stay filled.
  function startOver() {
    setCode("");
    setStep({ name: "credentials", loading: false });
  }

  if (step.name === "totp") {
    const locked = step.lockedUntilMs != null && lockRemaining > 0;
    const totpError =
      step.lockedUntilMs != null
        ? locked
          ? t("totp.locked", { time: formatDuration(lockRemaining) })
          : undefined
        : step.error;

    return (
      <AuthShell>
        <h1 className="grotesk m-0 text-[22px] font-extrabold" style={{ color: "var(--ink)" }}>
          {t("totp.title")}
        </h1>
        <p className="m-0 mt-1.5 text-[14px]" style={{ color: "var(--ink-soft)" }}>
          {t("totp.subtitle")}
        </p>
        <form className="mt-6 flex flex-col gap-4" onSubmit={handleTotp}>
          <FormField
            id="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            required
            disabled={locked}
            label={t("totp.codeLabel")}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            error={totpError}
          />
          <SubmitButton loading={step.loading} disabled={locked}>
            {t("totp.submit")}
          </SubmitButton>
        </form>
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={startOver}
            className="mono text-[12.5px] font-bold underline"
            style={{ color: "var(--ink-soft)" }}
          >
            {t("totp.startOver")}
          </button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <h1 className="grotesk m-0 text-[22px] font-extrabold" style={{ color: "var(--ink)" }}>
        {t("login.title")}
      </h1>
      <form className="mt-6 flex flex-col gap-4" onSubmit={handleCredentials}>
        <FormField
          id="email"
          type="email"
          required
          autoComplete="email"
          label={t("login.emailLabel")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <FormField
          id="password"
          type="password"
          required
          minLength={8}
          autoComplete="current-password"
          label={t("login.passwordLabel")}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={step.error}
        />
        <SubmitButton loading={step.loading}>{t("login.submit")}</SubmitButton>
      </form>
    </AuthShell>
  );
}
