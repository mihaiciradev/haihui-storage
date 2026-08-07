"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { api, ApiError, isStatus, errorDetail, retryAfterSeconds, retryTargetMs } from "@/lib/api";
import { useCountdown, formatDuration } from "@/lib/countdown";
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
  | { name: "submitting"; staff: StaffMember[]; selected: StaffMember }
  | {
      name: "locked";
      staff: StaffMember[];
      targetMs: number | null;
      scope?: "staff" | "location";
    };

const KEYPAD_DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export default function PartnerLoginPage() {
  const t = useTranslations("partner");
  const tShared = useTranslations("shared");
  const params = useParams<{ locationToken: string }>();
  const router = useRouter();
  const [step, setStep] = useState<Step>({ name: "loading" });
  const lockRemaining = useCountdown(step.name === "locked" ? step.targetMs : null);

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
      if (isStatus(err, 423)) {
        setStep({ name: "locked", staff, targetMs: retryTargetMs(err), scope: errorDetail(err)?.scope });
      } else if (isStatus(err, 429)) {
        const secs = retryAfterSeconds(err);
        setStep({
          name: "pin",
          staff,
          selected,
          pin: "",
          error: secs != null ? tShared("rateLimitedTimed", { time: formatDuration(secs) }) : tShared("rateLimited"),
        });
      } else if (isStatus(err, 401)) {
        setStep({ name: "pin", staff, selected, pin: "", error: t("pin.error") });
      } else {
        setStep({
          name: "pin",
          staff,
          selected,
          pin: "",
          error: err instanceof ApiError ? err.message : t("pin.error"),
        });
      }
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

  if (step.name === "locked") {
    const stillLocked = lockRemaining > 0;
    const time = formatDuration(lockRemaining);
    const lockedMsg =
      step.scope === "location"
        ? t("pin.lockedLocation", { time })
        : step.scope === "staff"
          ? t("pin.lockedStaff", { time })
          : t("pin.lockedGeneric", { time });
    return (
      <AuthShell>
        <div className="text-center">
          <span
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{
              background: stillLocked ? "var(--stop-tint)" : "var(--go-tint)",
              color: stillLocked ? "var(--stop)" : "var(--go)",
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
              <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.7" />
              <path
                d={stillLocked ? "M8 11V8a4 4 0 0 1 8 0v3" : "M8 11V8a4 4 0 0 1 7.5-2"}
                stroke="currentColor"
                strokeWidth="1.7"
              />
            </svg>
          </span>
          <h1
            className="grotesk m-0 mt-5 text-[22px] font-extrabold"
            style={{ color: "var(--ink)" }}
          >
            {t("pin.title")}
          </h1>
          <p
            className="m-0 mt-2 text-[14.5px]"
            style={{ color: stillLocked ? "var(--stop)" : "var(--go)" }}
          >
            {stillLocked ? lockedMsg : tShared("tryAgainNow")}
          </p>
          <button
            onClick={() => setStep({ name: "picking", staff: step.staff })}
            className="mono mt-5 inline-block text-[13px] font-bold underline"
            style={{ color: "var(--navy)" }}
          >
            {t("pin.back")}
          </button>
        </div>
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
