/**
 * Site maintenance notice — one switchboard for the whole site.
 *
 * To announce maintenance (e.g. while new pages are being built but are
 * not fully complete yet):
 *   1. Set `active` to true.
 *   2. Set `until` to the ISO 8601 moment the work ends, with the Pacific
 *      offset — e.g. "2026-12-05T17:00:00-08:00" (PST) or
 *      "2026-07-05T17:00:00-07:00" (PDT).
 *   3. Optionally list the affected routes in `pages` for the team's own
 *      record (the banner itself is site-wide and names no pages).
 *
 * The banner (app/components/layout/MaintenanceBanner.tsx) renders only
 * while `active` is true AND the current time is before `until`, and it
 * hides itself automatically once the moment passes. Set `active` back
 * to false to retire the notice early.
 *
 * A page that is not finished yet can render the UnderMaintenance
 * component (app/components/UnderMaintenance.tsx) instead of its real
 * content; /maintenance is that component as a standalone page.
 */
export const MAINTENANCE = {
  active: false,
  until: "",
  pages: [] as string[],
};

export function maintenanceEndsAt(): Date | null {
  if (!MAINTENANCE.until) return null;
  const end = new Date(MAINTENANCE.until);
  return Number.isNaN(end.getTime()) ? null : end;
}

export function isMaintenanceActive(now: Date = new Date()): boolean {
  if (!MAINTENANCE.active) return false;
  const end = maintenanceEndsAt();
  return end !== null && now < end;
}

/** "December 5, 2026, 5:00 PM PST" — always rendered in Pacific time. */
export function maintenanceUntilLabel(): string | null {
  const end = maintenanceEndsAt();
  if (!end) return null;
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(end);
}
