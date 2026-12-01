import type { ReactNode } from "react";
import "./portal.css";

// Client portal shell (Phase 2 Step 7). Deliberately outside the marketing
// chrome: signed-in clients get a quiet, summary-first surface. Auth itself
// is enforced in the page (server-side session check) and by the Step 5
// middleware; this layout is presentation only.

export const dynamic = "force-dynamic";

export default function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="portal-shell">
      <div className="portal-wrap">
        <div className="portal-topbar">
          <span className="portal-wordmark">FORHEMIT</span>
          {/* /auth/signout is the Step 5 route (POST-less link target kept
              as an anchor so it works with the route handler). */}
          <a className="portal-signout" href="/auth/signout">
            Sign out
          </a>
        </div>
        {children}
      </div>
    </div>
  );
}
