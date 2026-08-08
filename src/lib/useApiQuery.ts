import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

export type QueryState<T> =
  | { status: "loading" }
  | { status: "error"; error: unknown }
  | { status: "success"; data: T };

/**
 * Client-side GET against the API with `credentials: "include"`. Runs on mount
 * and whenever `path` changes; `reload()` refetches. Auth cookies live on the
 * API domain, so all reads must originate in the browser like this (see
 * AuthGuard / haihui-auth-architecture).
 */
export function useApiQuery<T>(path: string): {
  state: QueryState<T>;
  reload: () => void;
} {
  const [state, setState] = useState<QueryState<T>>({ status: "loading" });
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setState({ status: "loading" });
    api
      .get<T>(path)
      .then((data) => {
        if (!cancelled) setState({ status: "success", data });
      })
      .catch((error) => {
        if (!cancelled) setState({ status: "error", error });
      });
    return () => {
      cancelled = true;
    };
  }, [path, nonce]);

  const reload = useCallback(() => setNonce((n) => n + 1), []);
  return { state, reload };
}
