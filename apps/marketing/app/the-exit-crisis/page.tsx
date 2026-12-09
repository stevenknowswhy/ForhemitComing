import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { TheExitCrisisPageClient } from "./TheExitCrisisPageClient";

const title = "The Exit Crisis";
const description =
  "A generation of founders is reaching retirement with no successor and too few buyers. Most businesses taken to market never sell at all — and the founders who learn that late have the fewest options left.";

export const metadata: Metadata = {
  title,
  description,
  ...ogMetadata({
    file: "og-image.png",
    title: "The Exit Crisis | Forhemit",
    description,
    path: "/the-exit-crisis",
  }),
};

export default function TheExitCrisisPage() {
  return <TheExitCrisisPageClient />;
}
