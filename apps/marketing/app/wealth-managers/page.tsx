import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import "@forhemit/shared/styles/wealth-managers.css";
import "./styles/ink.css";
import { WealthManagersPageClient } from "@forhemit/shared/pages/WealthManagersPageClient";

const title = "For Wealth Managers — Forhemit";
const description =
  "For wealth managers: raise succession before someone else sets the terms. How Forhemit works with the advisor who makes the introduction.";

export const metadata: Metadata = {
  title: "For Wealth Managers",
  description,
  ...ogMetadata({
    file: "og-image.png",
    title,
    description,
    path: "/wealth-managers",
  }),
};

export default function WealthManagersPage() {
  return <WealthManagersPageClient />;
}
