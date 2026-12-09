import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { AssessPageClient } from "./AssessPageClient";

const title = "AI Feasibility Assessment (15–20 min)";
const description =
  "Take Forhemit's free AI feasibility assessment (15–20 minutes). Find out if your business qualifies for a tax-deferred (Section 1042) employee ownership transition.";

export const metadata: Metadata = {
  title,
  description,
  ...ogMetadata({
    file: "og-image.png",
    title,
    description,
    path: "/assess",
  }),
};

export default function AssessPage() {
  return <AssessPageClient />;
}
