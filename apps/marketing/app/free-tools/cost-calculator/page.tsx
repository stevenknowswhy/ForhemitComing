import type { Metadata } from "next";
import { CostCalculatorClient } from "./CostCalculatorClient";

// NOTE (metadata pattern): the root layout title template appends
// " | Forhemit", so the title here must NOT carry that suffix itself.
const title = "ESOP Cost Calculator";
const description =
  "See what you'd actually keep — after tax — three ways: sell to your employees through Forhemit, a traditional ESOP, or a buyer / PE firm. Five steps, about 60 seconds, no email required.";

export const metadata: Metadata = {
  alternates: { canonical: "/free-tools/cost-calculator" },
  title,
  description,
  openGraph: {
    title,
    description,
  },
};

export default function CostCalculatorPage() {
  return (
    <main id="main" tabIndex={-1}>
      <CostCalculatorClient />
    </main>
  );
}
