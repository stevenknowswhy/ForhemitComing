import Link from "next/link";
import { maintenanceUntilLabel } from "@/lib/maintenance";
import "./UnderMaintenance.css";

/**
 * Placeholder for a page that is being built but is not fully complete.
 * Render this instead of the page's real content (or link the route to
 * /maintenance) and set the window in lib/maintenance.ts — the site-wide
 * banner and this page read the same `until` from there.
 */
export function UnderMaintenance() {
  const until = maintenanceUntilLabel();

  return (
    <main id="main" tabIndex={-1} className="under-maintenance">
      <p className="under-maintenance-eyebrow">Under maintenance</p>
      <h1 className="under-maintenance-title">This page is being finished.</h1>
      <p className="under-maintenance-body">
        We are completing this page so it meets the same standard as the rest
        of the site.
        {until ? <> It will be back by {until}.</> : null}
      </p>
      <p className="under-maintenance-body">
        If you need us in the meantime, call{" "}
        <a href="tel:+15104054330">(510) 405-4330</a> or{" "}
        <Link href="/contact">contact us</Link>.
      </p>
      <p className="under-maintenance-home">
        <Link href="/">Return to the homepage</Link>
      </p>
    </main>
  );
}
