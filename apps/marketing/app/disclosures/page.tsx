import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { ModuleRenderer } from "@forhemit/shared/modules";
import { disclosuresContent } from "./content";

export const metadata: Metadata = {
  title: "Notes & Disclosures",
  description:
    "The notes and disclosures behind Forhemit's published statistics and fees — sources, what the fees cover, and what they do not.",
  ...ogMetadata({
    file: "og-image.png",
    title: "Notes & Disclosures | Forhemit",
    description:
      "The notes and disclosures behind Forhemit's published statistics and fees — sources, what the fees cover, and what they do not.",
    path: "/disclosures",
  }),
};

export default function DisclosuresPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ModuleRenderer modules={disclosuresContent.modules} />
    </main>
  );
}
