import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { CostCalculatorClient } from "./CostCalculatorClient";

const title = "ESOP Cost Calculator";
const description =
  "See what you'd actually keep — after tax — three ways: sell to your employees through Forhemit, a traditional ESOP, or a buyer / PE firm. Five steps, about 60 seconds, no email required.";

export const metadata: Metadata = {
  title,
  description,
  ...ogMetadata({
    file: "og-image.png",
    title,
    description,
    path: "/free-tools/cost-calculator",
  }),
};

export default function CostCalculatorPage() {
  return (
    <main
      id="main"
      tabIndex={-1}
      data-module="cost-calculator"
      className="bg-ground font-body text-dsink"
    >
      <CostCalculatorClient />
    </main>
  );
}
