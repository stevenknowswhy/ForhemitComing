import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { LegalPracticesClient } from "./LegalPracticesClient";

const title = "For Attorneys | Forhemit";
const description =
  "For attorneys: raise employee ownership before a broker or buyer sets the terms. How Forhemit works with the attorney who makes the introduction.";

export const metadata: Metadata = {
  title: "For Attorneys",
  description,
  ...ogMetadata({
    file: "og-image.png",
    title,
    description,
    path: "/legal-practices",
  }),
};

export default function LegalPracticesPage() {
  return <LegalPracticesClient />;
}
