"use client";

import { usePathname } from "next/navigation";
import {
  isMaintenanceActive,
  maintenanceUntilLabel,
} from "@/lib/maintenance";
import "./MaintenanceBanner.css";

/**
 * Site-wide maintenance notice (lib/maintenance.ts is the switchboard).
 * Fixed to the bottom of the viewport: the global header is a fixed
 * overlay, so a top bar would collide with it. Carries the same chrome
 * exclusions as GlobalHeader, plus the printable pricing one-pager.
 */
export function MaintenanceBanner() {
  const pathname = usePathname();

  if (
    pathname === "/" ||
    pathname === "/coming-soon" ||
    pathname === "/benefits" ||
    pathname === "/how-we-do-it-differently" ||
    pathname === "/press" ||
    pathname === "/pricing/one-pager" ||
    pathname.startsWith("/blog") ||
    pathname.startsWith("/admin")
  ) {
    return null;
  }

  if (!isMaintenanceActive()) {
    return null;
  }
  const until = maintenanceUntilLabel();
  if (!until) {
    return null;
  }

  return (
    <div className="maintenance-banner" role="status">
      <p>
        Some pages are temporarily under maintenance until {until}. If you
        need us sooner, call <a href="tel:+15104054330">(510) 405-4330</a>.
      </p>
    </div>
  );
}
