const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

export class ApiError extends Error {
  status: number;
  /** Raw `detail` from the API body (string, object, array, or undefined). */
  detail: unknown;
  constructor(message: string, status: number, detail?: unknown) {
    super(message);
    this.status = status;
    this.detail = detail;
  }
}

/** Structured `detail` object the API attaches to 423 / 429 / TOTP errors. */
export interface ErrorDetail {
  reason?: string; // e.g. "pending_expired" | "invalid_code"
  scope?: "staff" | "location"; // which entity a partner lockout applies to
  retry_after_seconds?: number;
  locked_until?: string; // ISO timestamp
}

/** Narrowing helper: true when `err` is an ApiError with the given HTTP status. */
export function isStatus(err: unknown, status: number): err is ApiError {
  return err instanceof ApiError && err.status === status;
}

/** The structured `detail` object if the error carries one (not a string/array). */
export function errorDetail(err: unknown): ErrorDetail | null {
  if (
    err instanceof ApiError &&
    err.detail !== null &&
    typeof err.detail === "object" &&
    !Array.isArray(err.detail)
  ) {
    return err.detail as ErrorDetail;
  }
  return null;
}

/** Seconds to wait, from a 423/429 error body — or null if the API gave none. */
export function retryAfterSeconds(err: unknown): number | null {
  const secs = errorDetail(err)?.retry_after_seconds;
  return typeof secs === "number" ? secs : null;
}

/** Absolute unlock time (ms epoch) for a 423, preferring `locked_until`. */
export function retryTargetMs(err: unknown): number | null {
  const d = errorDetail(err);
  if (!d) return null;
  if (d.locked_until) {
    const parsed = Date.parse(d.locked_until);
    if (!Number.isNaN(parsed)) return parsed;
  }
  if (typeof d.retry_after_seconds === "number") {
    return Date.now() + d.retry_after_seconds * 1000;
  }
  return null;
}

// FastAPI's default error shape is { detail: string } for plain HTTPExceptions
// and { detail: [{ msg, loc, type, ... }, ...] } for pydantic validation errors.
function extractErrorMessage(data: unknown, status: number): string {
  if (data && typeof data === "object" && "detail" in data) {
    const detail = (data as { detail: unknown }).detail;
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail)) {
      const messages = detail
        .map((item) => (item && typeof item === "object" && "msg" in item ? String(item.msg) : null))
        .filter((msg): msg is string => Boolean(msg));
      if (messages.length > 0) return messages.join(" ");
    }
  }
  return `Request failed with status ${status}`;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json().catch(() => null) : null;

  if (!res.ok) {
    const detail =
      data && typeof data === "object" && "detail" in data
        ? (data as { detail: unknown }).detail
        : undefined;
    throw new ApiError(extractErrorMessage(data, res.status), res.status, detail);
  }

  return data as T;
}

// Multipart upload — no JSON Content-Type so the browser sets the boundary.
async function uploadRequest<T>(path: string, form: FormData): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    credentials: "include",
    body: form,
  });
  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json().catch(() => null) : null;
  if (!res.ok) {
    const detail =
      data && typeof data === "object" && "detail" in data
        ? (data as { detail: unknown }).detail
        : undefined;
    throw new ApiError(extractErrorMessage(data, res.status), res.status, detail);
  }
  return data as T;
}

export const api = {
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: "POST", body: body !== undefined ? JSON.stringify(body) : undefined }),
  get: <T>(path: string) => request<T>(path, { method: "GET" }),
  del: <T>(path: string) => request<T>(path, { method: "DELETE" }),
  upload: <T>(path: string, form: FormData) => uploadRequest<T>(path, form),
};
