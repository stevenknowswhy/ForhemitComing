import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { PrivacyPageClient } from "./PrivacyPageClient";

const title = "Privacy Policy";
const description =
  "How Forhemit collects, uses, and protects your personal information. Our commitment to data privacy and confidentiality.";

export const metadata: Metadata = {
  title,
  description,
  ...ogMetadata({
    file: "og-image.png",
    title,
    description,
    path: "/privacy",
  }),
};

export default function PrivacyPage() {
  return <PrivacyPageClient />;
}
