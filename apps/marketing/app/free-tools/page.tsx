import type { Metadata } from "next";
import { FreeToolsPageClient } from "./FreeToolsPageClient";

// NOTE (metadata pattern, per faq/opt-in on main): the root layout title
// template appends " | Forhemit", so the title here must NOT carry that
// suffix itself — pages that do are the duplicated "| Forhemit | Forhemit"
// bug found in the 2026-11-28 audit.
const title = "Free Tools | Employee Ownership Succession";
const description =
  "Free tools and resources for selling your business to your employees — the full cost stack, the four-month path, feasibility, and pages for your advisors. No signup.";

export const metadata: Metadata = {
  alternates: { canonical: "/free-tools" },
  title,
  description,
  openGraph: {
    title,
    description,
  },
};

export default function FreeToolsPage() {
  return <FreeToolsPageClient />;
}
