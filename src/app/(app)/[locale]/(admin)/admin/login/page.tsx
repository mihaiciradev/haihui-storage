"use client";

import { useState, FormEvent } from "react";
import { useTranslations } from "next-intl";
import { api, ApiError } from "@/lib/api";
import { useRouter } from "@/i18n/navigation";
import AuthShell from "../../../components/AuthShell";
import FormField from "../../../components/FormField";
import SubmitButton from "../../../components/SubmitButton";

type Step =
  | { name: "credentials"; loading: boolean; error?: string }
  | { name: "totp"; loading: boolean; error?: string };

export default function AdminLoginPage() {
  const t = useTranslations("admin");
  const tShared = useTranslations("shared");
  const router = useRouter();
  const [step, setStep] = useState<Step>({ name: "credentials", loading: false });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  async function handleCredentials(e: FormEvent) {
    e.preventDefault();
    setStep({ name: "credentials", loading: true });
    try {
      await api.post<{ status: string }>("/admin/auth/login", { email, password });
      setStep({ name: "totp", loading: false });
    } catch (err) {
      setStep({
        name: "credentials",
        loading: false,
        error: err instanceof ApiError ? err.message : tShared("genericError"),
      });
    }
  }

  async function handleTotp(e: FormEvent) {
    e.preventDefault();
    setStep({ name: "totp", loading: true });
    try {
      await api.post("/admin/auth/totp/verify", { code });
      router.replace("/admin");
    } catch (err) {
      setStep({
        name: "totp",
        loading: false,
        error: err instanceof ApiError ? err.message : tShared("genericError"),
      });
    }
  }

  if (step.name === "totp") {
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
            label={t("totp.codeLabel")}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            error={step.error}
          />
          <SubmitButton loading={step.loading}>{t("totp.submit")}</SubmitButton>
        </form>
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
