import type { Metadata } from "next";
import { PricingPageClient } from "./PricingPageClient";

export const metadata: Metadata = {
  alternates: { canonical: "/pricing" },
  title: "Pricing",
  description:
    "Self Guided is $3,000 one-time; Managed is a fixed $75,000, $100,000, or $125,000 by tier, paid at verified gates. The guarantee and how we make money, in the open.",
};

export default function PricingPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PricingPageClient />
    </main>
  );
}
