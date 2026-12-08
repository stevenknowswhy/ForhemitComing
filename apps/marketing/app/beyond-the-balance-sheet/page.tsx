import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { BeyondBalanceSheetPageClient } from "./BeyondBalanceSheetPageClient";

const title = "Beyond the Balance Sheet";
const description =
  "The most valuable things in a founder-led company — trust, craft, reputation, the people themselves — appear nowhere in its financial statements. The right exit is the one that prices them anyway.";

export const metadata: Metadata = {
  title,
  description,
  ...ogMetadata({
    file: "og-image.png",
    title: "Beyond the Balance Sheet | Forhemit",
    description,
    path: "/beyond-the-balance-sheet",
  }),
};

export default function BeyondBalanceSheetPage() {
  return <BeyondBalanceSheetPageClient />;
}
