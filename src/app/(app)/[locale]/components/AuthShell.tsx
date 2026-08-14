import Logo from "./Logo";
import AppFooter from "./AppFooter";

export default function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-28 -top-28 h-[400px] w-[400px] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--brass-tint), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-32 h-[360px] w-[360px] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--navy-tint), transparent 70%)" }}
      />

      <header className="relative flex justify-center px-5 pt-8 sm:px-8">
        <Logo />
      </header>

      <main className="relative flex flex-1 items-center justify-center px-5 py-10 sm:px-8">
        <div
          className="w-full max-w-[420px] rounded-2xl border-[1.5px] p-7 sm:p-8"
          style={{ background: "var(--surface)", borderColor: "var(--rule)", boxShadow: "var(--shadow)" }}
        >
          {children}
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
