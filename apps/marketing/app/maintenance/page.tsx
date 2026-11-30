import type { Metadata } from "next";
import { UnderMaintenance } from "../components/UnderMaintenance";

export const metadata: Metadata = {
  title: "Under Maintenance",
  description:
    "This Forhemit page is temporarily under maintenance. Call (510) 405-4330 if you need us in the meantime.",
  alternates: { canonical: "/maintenance" },
  robots: { index: false, follow: false },
};

/**
 * /maintenance — the standalone under-maintenance page. Point an
 * unfinished route here (or render UnderMaintenance in the page itself)
 * and set the window in lib/maintenance.ts.
 */
export default function MaintenancePage() {
  return <UnderMaintenance />;
}
