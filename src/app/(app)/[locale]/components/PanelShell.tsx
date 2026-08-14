import type { ReactNode } from "react";
import Logo from "./Logo";
import LogoutButton from "./LogoutButton";
import UserBadge from "./UserBadge";
import AppFooter from "./AppFooter";

/**
 * Wide app layout (list/form/panel screens) — a sticky header with the logo,
 * the signed-in user's identity and an optional logout, over a max-width
 * content column, closed by the shared site footer. AuthShell stays for the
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
      <header
        className="sticky top-0 z-30 border-b backdrop-blur"
        style={{ borderColor: "var(--rule)", background: "color-mix(in srgb, var(--paper) 88%, transparent)" }}
      >
        <div className="mx-auto flex w-full max-w-[880px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Logo />
          <div className="flex min-w-0 items-center gap-4">
            <UserBadge />
            {logoutEndpoint && logoutRedirect && (
              <>
                <span aria-hidden className="h-5 w-px" style={{ background: "var(--rule)" }} />
                <LogoutButton endpoint={logoutEndpoint} redirectTo={logoutRedirect} />
              </>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[880px] flex-1 px-5 py-8 sm:px-8">
        {children}
      </main>
      <AppFooter />
    </div>
  );
}
