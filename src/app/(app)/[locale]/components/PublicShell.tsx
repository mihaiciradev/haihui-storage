import type { ReactNode } from "react";
import Logo from "./Logo";

/** Slim public chrome for the traveler-facing booking pages. */
export default function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex flex-1 flex-col">
      <header className="relative border-b" style={{ borderColor: "var(--rule)" }}>
        <div className="mx-auto flex w-full max-w-[900px] items-center justify-between px-5 py-4 sm:px-8">
          {/* Plain anchor: home is the marketing root ("/"), outside the [locale] tree. */}
          <a href="/" aria-label="Haihui Storage">
            <Logo />
          </a>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[900px] flex-1 px-5 py-8 sm:px-8">{children}</main>
    </div>
  );
}
