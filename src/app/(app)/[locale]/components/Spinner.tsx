/**
 * Brand loading indicator: a navy→brass ring spinner with an optional label.
 * Purely presentational — safe to use in server or client components.
 */
export default function Spinner({
  label,
  size = 38,
  className = "",
}: {
  label?: string;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 py-10 ${className}`}
      role="status"
      aria-live="polite"
    >
      <span className="hh-spinner" style={{ width: size, height: size }} aria-hidden="true" />
      {label ? (
        <span
          className="mono text-[12px] font-bold uppercase tracking-[0.12em]"
          style={{ color: "var(--ink-soft)" }}
        >
          {label}
        </span>
      ) : (
        <span className="sr-only">Loading</span>
      )}
    </div>
  );
}
