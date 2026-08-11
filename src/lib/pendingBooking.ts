import type { CreateBookingInput } from "./locations";

// The booking the traveler assembled before we sent them off to verify their
// email. Stashed in localStorage so we can finish it when they return signed in.
const KEY = "haihui-pending-booking";

export function savePendingBooking(payload: CreateBookingInput): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(payload));
  } catch {
    // storage unavailable — the flow just won't auto-resume
  }
}

export function readPendingBooking(): CreateBookingInput | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CreateBookingInput) : null;
  } catch {
    return null;
  }
}

export function clearPendingBooking(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
