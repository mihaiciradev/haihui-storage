import Link from "next/link";

export default function Header() {
  return (
    <header className="relative flex items-center gap-2.5 px-5 pt-6 sm:px-8">
      <Link href="/" className="flex items-center gap-2.5">
        <img src="/assets/haihui-logo-color.svg" alt="Haihui Storage" width={26} height={33} />
        <span className="grotesk text-[15px] font-bold tracking-[-0.01em]" style={{ color: "var(--ink)" }}>
          Hai<span style={{ color: "var(--brass-deep)" }}>Hui</span>
        </span>
        <span
          className="mono text-[10px] font-medium uppercase tracking-[0.24em]"
          style={{ color: "var(--ink-soft)" }}
        >
          Storage
        </span>
      </Link>
    </header>
  );
}
