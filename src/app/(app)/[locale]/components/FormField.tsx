import { InputHTMLAttributes } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function FormField({ label, error, id, ...props }: FormFieldProps) {
  return (
    <label className="flex flex-col gap-1.5" htmlFor={id}>
      <span
        className="mono text-[11px] font-bold uppercase tracking-[0.1em]"
        style={{ color: "var(--ink-soft)" }}
      >
        {label}
      </span>
      <input
        id={id}
        className="rounded-xl border-[1.5px] px-4 py-3 text-[15px] outline-none transition-colors focus:border-[var(--navy)]"
        style={{
          borderColor: error ? "var(--stop)" : "var(--rule)",
          background: "var(--surface)",
          color: "var(--ink)",
        }}
        {...props}
      />
      {error && (
        <span className="text-[12.5px]" style={{ color: "var(--stop)" }}>
          {error}
        </span>
      )}
    </label>
  );
}
