export default function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <img src="/assets/haihui-logo-color.svg" alt="Haihui Storage" width={24} height={30} />
      <span className="grotesk text-[14px] font-bold tracking-[-0.01em]" style={{ color: "var(--ink)" }}>
        Hai<span style={{ color: "var(--brass-deep)" }}>Hui</span>
      </span>
      <span
        className="mono text-[10px] font-medium uppercase tracking-[0.24em]"
        style={{ color: "var(--ink-soft)" }}
      >
        Storage
      </span>
    </div>
  );
}
