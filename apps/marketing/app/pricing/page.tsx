import type { Metadata } from "next";
import { ModuleRenderer } from "@forhemit/shared/modules";
import { pricingContent } from "./content";

export const metadata: Metadata = {
  alternates: { canonical: "/pricing" },
  title: "Pricing",
  description:
    "Self Guided is $3,000 one-time; Managed is a fixed $75,000, $100,000, or $125,000 by tier, paid at verified gates. The guarantee and how we make money, in the open.",
};

export default function PricingPage() {
  return (
    <main id="main" tabIndex={-1}>
      {/* Group A port (D126): the page is an ordered list of shared
          modules rendered from ./content.ts — the legacy
          PricingPageClient and its page CSS are retired. URL and
          metadata are unchanged (D245). */}
      <ModuleRenderer modules={pricingContent.modules} />
    </main>
  );
}
