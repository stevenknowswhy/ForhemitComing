import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { ModuleRenderer } from "@forhemit/shared/modules";
import { businessOwnersContent } from "./content";

const ogTitle = "For Business Owners | 100% Employee Ownership Succession";
const description =
  "For founders weighing what comes next: who qualifies, how the Section 1042 tax-deferred treatment works, what you risk, and what your life looks like after close.";

export const metadata: Metadata = {
  title: "For Business Owners",
  description,
  ...ogMetadata({
    file: "og-business-owners.png",
    title: ogTitle,
    description,
    path: "/business-owners",
  }),
};

export default function BusinessOwnersPage() {
  return (
    <main id="main" tabIndex={-1}>
      {/* Group A rebuild (D214): the page is an ordered list of shared
          modules rendered from ./content.ts — the legacy
          BusinessOwnersPageClient, its components, and its page CSS
          are retired. URL and metadata are unchanged (D245). The
          legacy confidential-intake modal is retired with it; the one
          canonical call to action routes to /contact (D163). */}
      <ModuleRenderer modules={businessOwnersContent.modules} />
    </main>
  );
}
