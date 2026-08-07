import { useEffect, useState } from "react";

/** Formats seconds as "m:ss" (e.g. 905 → "15:05"). */
export function formatDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

/**
 * Whole seconds remaining until `targetMs`, ticking every second down to 0.
 * Pass `null` when there is nothing to count down (returns 0). The interval
 * stops itself once it reaches 0.
 */
export function useCountdown(targetMs: number | null): number {
  const [remaining, setRemaining] = useState(() =>
    targetMs == null ? 0 : Math.max(0, Math.ceil((targetMs - Date.now()) / 1000)),
  );

  useEffect(() => {
    if (targetMs == null) {
      setRemaining(0);
      return;
    }
    const compute = () => Math.max(0, Math.ceil((targetMs - Date.now()) / 1000));
    setRemaining(compute());
    const id = setInterval(() => {
      const r = compute();
      setRemaining(r);
      if (r <= 0) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  return remaining;
}
