import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { FreeToolsPageClient } from "./FreeToolsPageClient";

const ogTitle = "Free Tools | Employee Ownership Succession";
const description =
  "Free tools and resources for selling your business to your employees — the full cost stack, the four-month path, feasibility, and pages for your advisors. No signup.";

export const metadata: Metadata = {
  title: "Free Tools",
  description,
  ...ogMetadata({
    file: "og-image.png",
    title: ogTitle,
    description,
    path: "/free-tools",
  }),
};

export default function FreeToolsPage() {
  return <FreeToolsPageClient />;
}
