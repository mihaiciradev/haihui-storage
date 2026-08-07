"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { api, ApiError } from "@/lib/api";
import { useRouter } from "@/i18n/navigation";
import AuthShell from "../../../components/AuthShell";
import SubmitButton from "../../../components/SubmitButton";

interface StaffMember {
  id: string;
  name: string;
}

const PIN_MIN_LENGTH = 4;
const PIN_MAX_LENGTH = 6;

type Step =
  | { name: "loading" }
  | { name: "roster-error"; message: string }
  | { name: "picking"; staff: StaffMember[] }
  | { name: "pin"; staff: StaffMember[]; selected: StaffMember; pin: string; error?: string }
  | { name: "submitting"; staff: StaffMember[]; selected: StaffMember };

const KEYPAD_DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export default function PartnerLoginPage() {
  const t = useTranslations("partner");
  const tShared = useTranslations("shared");
  const params = useParams<{ locationToken: string }>();
  const router = useRouter();
  const [step, setStep] = useState<Step>({ name: "loading" });

  useEffect(() => {
    let cancelled = false;
    api
      .post<{ staff: StaffMember[] }>("/partner/auth/roster", { location_token: params.locationToken })
      .then((res) => {
        if (cancelled) return;
        setStep({ name: "picking", staff: res.staff });
      })
      .catch((err) => {
        if (cancelled) return;
        setStep({
          name: "roster-error",
          message: err instanceof ApiError ? err.message : t("roster.loadError"),
        });
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.locationToken]);

  function selectStaff(staff: StaffMember[], selected: StaffMember) {
    setStep({ name: "pin", staff, selected, pin: "" });
  }

  async function submitPin(staff: StaffMember[], selected: StaffMember, pin: string) {
    setStep({ name: "submitting", staff, selected });
    try {
      await api.post("/partner/auth/login", {
        location_token: params.locationToken,
        staff_id: selected.id,
        pin,
      });
      router.replace("/partner/dashboard");
    } catch (err) {
      setStep({
        name: "pin",
        staff,
        selected,
        pin: "",
        error: err instanceof ApiError ? err.message : t("pin.error"),
      });
    }
  }

  function pressDigit(current: Extract<Step, { name: "pin" }>, digit: string) {
    const pin = (current.pin + digit).slice(0, PIN_MAX_LENGTH);
    if (pin.length === PIN_MAX_LENGTH) {
      submitPin(current.staff, current.selected, pin);
    } else {
      setStep({ ...current, pin, error: undefined });
    }
  }

  if (step.name === "loading" || step.name === "submitting") {
    return (
      <AuthShell>
        <p className="m-0 text-center text-[15px]" style={{ color: "var(--ink-soft)" }}>
          {tShared("loading")}
        </p>
      </AuthShell>
    );
  }

  if (step.name === "roster-error") {
    return (
      <AuthShell>
        <p className="m-0 text-center text-[15px]" style={{ color: "var(--stop)" }}>
          {step.message}
        </p>
      </AuthShell>
    );
  }

  if (step.name === "picking") {
    return (
      <AuthShell>
        <h1 className="grotesk m-0 text-[22px] font-extrabold" style={{ color: "var(--ink)" }}>
          {t("roster.title")}
        </h1>
        <p className="m-0 mt-1.5 text-[14px]" style={{ color: "var(--ink-soft)" }}>
          {t("roster.subtitle")}
        </p>
        <div className="mt-6 grid gap-2.5">
          {step.staff.map((member) => (
            <button
              key={member.id}
              onClick={() => selectStaff(step.staff, member)}
              className="grotesk rounded-xl border-[1.5px] px-4 py-3 text-left text-[15px] font-bold transition-colors hover:border-[var(--navy)]"
              style={{ borderColor: "var(--rule)", background: "var(--surface)", color: "var(--ink)" }}
            >
              {member.name}
            </button>
          ))}
        </div>
      </AuthShell>
    );
  }

  const canConfirm = step.pin.length >= PIN_MIN_LENGTH;

  return (
    <AuthShell>
      <div className="flex items-center justify-between">
        <h1 className="grotesk m-0 text-[22px] font-extrabold" style={{ color: "var(--ink)" }}>
          {t("pin.title")}
        </h1>
        <button
          onClick={() => setStep({ name: "picking", staff: step.staff })}
          className="mono text-[11px] font-bold uppercase tracking-[0.08em]"
          style={{ color: "var(--ink-soft)" }}
        >
          {t("pin.back")}
        </button>
      </div>
      <p className="m-0 mt-1.5 text-[14px]" style={{ color: "var(--ink-soft)" }}>
        {step.selected.name}
      </p>

      <div className="mt-6 flex justify-center gap-2.5">
        {Array.from({ length: PIN_MAX_LENGTH }, (_, i) => (
          <span
            key={i}
            className="h-3.5 w-3.5 rounded-full border-[1.5px]"
            style={{
              borderColor: "var(--navy)",
              background: i < step.pin.length ? "var(--navy)" : "transparent",
            }}
          />
        ))}
      </div>

      {step.error && (
        <p className="m-0 mt-3 text-center text-[12.5px]" style={{ color: "var(--stop)" }}>
          {step.error}
        </p>
      )}

      <div className="mt-6 grid grid-cols-3 gap-2.5">
        {KEYPAD_DIGITS.map((digit) => (
          <button
            key={digit}
            onClick={() => pressDigit(step, digit)}
            className="grotesk rounded-xl border-[1.5px] py-3.5 text-[18px] font-bold"
            style={{ borderColor: "var(--rule)", background: "var(--surface)", color: "var(--ink)" }}
          >
            {digit}
          </button>
        ))}
        <span />
        <button
          onClick={() => pressDigit(step, "0")}
          className="grotesk rounded-xl border-[1.5px] py-3.5 text-[18px] font-bold"
          style={{ borderColor: "var(--rule)", background: "var(--surface)", color: "var(--ink)" }}
        >
          0
        </button>
        <button
          onClick={() => setStep({ ...step, pin: step.pin.slice(0, -1), error: undefined })}
          aria-label="Backspace"
          className="flex items-center justify-center"
          style={{ color: "var(--ink-soft)" }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M8 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-6-7 6-7Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M13 10.5 17 14M17 10.5 13 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="mt-4">
        <SubmitButton
          type="button"
          disabled={!canConfirm}
          onClick={() => submitPin(step.staff, step.selected, step.pin)}
        >
          {t("pin.confirm")}
        </SubmitButton>
      </div>
    </AuthShell>
  );
}
