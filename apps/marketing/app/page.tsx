import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { ModuleRenderer } from "@forhemit/shared/modules";
import { homepageContent } from "./home/content";

export const metadata: Metadata = ogMetadata({
  file: "og-home.png",
  title:
    "Forhemit | 100% Employee Ownership Succession for Founder-Led Businesses",
  description:
    "Transition your business to 100% employee ownership. Preserve your legacy and steward your company's future with Forhemit — Section 1042 tax-deferred treatment may be available to qualifying sellers.",
  path: "/",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Forhemit PBC",
  url: "https://www.forhemit.com",
  description:
    "Forhemit helps founder-led businesses pursue 100% employee-ownership succession with ESOP structuring and post-close support.",
  "@id": "https://www.forhemit.com/#organization",
  sameAs: [],
  logo: "https://www.forhemit.com/logo.png",
  founder: { "@id": "https://www.forhemit.com/about#stefano-stokes" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-510-405-4330",
    email: "Stefano.stokes@forhemit.com",
    contactType: "sales",
    areaServed: "US",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Francisco",
    addressRegion: "CA",
    addressCountry: "US",
  },
  areaServed: "US",
  knowsAbout: [
    "ESOP structuring",
    "Employee ownership succession",
    "Section 1042 tax deferral",
    "Business succession planning",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Forhemit",
  url: "https://www.forhemit.com",
  publisher: {
    "@id": "https://www.forhemit.com/#organization",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      {/* Website v3 homepage: an ordered list of shared modules rendered
          from app/home/content.ts (D96, D223) under the one chrome
          (D225) — the page's own HomeInk header/footer are retired; the
          ink section components other pages still use stay until their
          rebuild group. */}
      <main id="main" tabIndex={-1}>
        <ModuleRenderer modules={homepageContent.modules} />
      </main>
    </>
  );
}
