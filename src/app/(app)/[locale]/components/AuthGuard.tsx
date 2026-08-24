"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { api, isStatus, retryAfterSeconds } from "@/lib/api";
import { formatDuration } from "@/lib/countdown";
import { useRouter } from "@/i18n/navigation";
import { SessionProvider, type Session, type SessionRole } from "@/lib/session";
import AuthShell from "./AuthShell";
import Spinner from "./Spinner";

type State = "checking" | "authorized" | "error";

/** Map a `/me` endpoint to the role it authenticates. */
function roleForEndpoint(endpoint: string): SessionRole {
  if (endpoint.startsWith("/admin")) return "admin";
  if (endpoint.startsWith("/partner")) return "partner";
  return "traveler";
}

/**
 * Client-side session gate. Calls the given `/me` endpoint with the browser's
 * credentials and only renders `children` once the API confirms a valid session.
 *
 * Why this runs in the browser and not in proxy.ts: the API (api.haihuistorage.ro)
 * is a same-site subdomain of the frontend but still a separate origin, and its
 * session cookie isn't guaranteed to reach the frontend edge (that depends on the
 * cookie's Domain attribute). The browser attaches it on credentialed calls to the
 * API regardless, which is exactly what `api.get` does (`credentials: "include"`).
 *
 * Note: `children` are placeholder screens today. Once these pages render real
 * per-user data, fetch that data *after* the /me check (or behind its own
 * authenticated request) rather than passing it through here, since server-
 * rendered children are still serialized into the payload before the gate runs.
 */
export default function AuthGuard({
  endpoint,
  redirectTo,
  children,
}: {
  endpoint: string;
  redirectTo: string;
  children: ReactNode;
}) {
  const t = useTranslations("shared");
  const router = useRouter();
  const [state, setState] = useState<State>("checking");
  const [errorMsg, setErrorMsg] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    let cancelled = false;
    setState("checking");

    api
      .get<Record<string, unknown>>(endpoint)
      .then((data) => {
        if (cancelled) return;
        setSession({ role: roleForEndpoint(endpoint), raw: data ?? {} });
        setState("authorized");
      })
      .catch((err) => {
        if (cancelled) return;
        // No valid session → send them to sign in. Any other failure (API
        // unreachable, 5xx) shouldn't silently bounce a possibly-valid session,
        // so surface a retry instead.
        if (isStatus(err, 401)) {
          router.replace(redirectTo);
        } else if (isStatus(err, 429)) {
          const secs = retryAfterSeconds(err);
          setErrorMsg(secs != null ? t("rateLimitedTimed", { time: formatDuration(secs) }) : t("rateLimited"));
          setState("error");
        } else {
          setErrorMsg(t("genericError"));
          setState("error");
        }
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, redirectTo, attempt]);

  if (state === "authorized") return <SessionProvider value={session}>{children}</SessionProvider>;

  return (
    <AuthShell>
      <div className="text-center">
        {state === "checking" ? (
          <Spinner label={t("loading")} />
        ) : (
          <>
            <p className="m-0 text-[15px]" style={{ color: "var(--stop)" }}>
              {errorMsg || t("genericError")}
            </p>
            <button
              type="button"
              onClick={() => setAttempt((a) => a + 1)}
              className="mono mt-4 inline-block text-[13px] font-bold underline"
              style={{ color: "var(--navy)" }}
            >
              {t("retry")}
            </button>
          </>
        )}
      </div>
    </AuthShell>
  );
}
