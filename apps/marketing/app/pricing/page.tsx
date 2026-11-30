import type { Metadata } from "next";
import { PricingPageClient } from "./PricingPageClient";

export const metadata: Metadata = {
  alternates: { canonical: "/pricing" },
  title: "Pricing",
  description:
    "Self Guided Transition Service is $3,000 one-time — the complete toolkit for running your own transition. Managed engagements are a fixed $75,000, $100,000, or $125,000 by tier, with a dedicated lead. The guarantee, the gates, and how we make money, in the open.",
};

export default function PricingPage() {
  return <PricingPageClient />;
}
