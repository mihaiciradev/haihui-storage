import type { ReactNode } from "react";
import Logo from "./Logo";
import LogoutButton from "./LogoutButton";

/**
 * Wide app layout (list/form/panel screens) — a header with the logo and an
 * optional logout, over a max-width content column. AuthShell stays for the
 * narrow centered auth cards.
 */
export default function PanelShell({
  children,
  logoutEndpoint,
  logoutRedirect,
}: {
  children: ReactNode;
  logoutEndpoint?: string;
  logoutRedirect?: string;
}) {
  return (
    <div className="relative flex flex-1 flex-col">
      <header className="relative border-b" style={{ borderColor: "var(--rule)" }}>
        <div className="mx-auto flex w-full max-w-[880px] items-center justify-between px-5 py-4 sm:px-8">
          <Logo />
          {logoutEndpoint && logoutRedirect && (
            <LogoutButton endpoint={logoutEndpoint} redirectTo={logoutRedirect} />
          )}
        </div>
      </header>
      <main className="mx-auto w-full max-w-[880px] flex-1 px-5 py-8 sm:px-8">
        {children}
      </main>
    </div>
  );
}
