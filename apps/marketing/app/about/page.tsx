import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { ModuleRenderer } from "@forhemit/shared/modules";
import { aboutContent } from "./content";

const ogTitle = "About Forhemit | Employee Ownership Succession";
const description =
  "Forhemit is a California Public Benefit Corporation helping founder-led businesses transition to 100% employee ownership through ESOP structuring and post-close support.";

export const metadata: Metadata = {
  title: "About",
  description,
  ...ogMetadata({
    file: "og-about.png",
    title: ogTitle,
    description,
    path: "/about",
  }),
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.forhemit.com/about#stefano-stokes",
  name: "Stefano Stokes",
  jobTitle: "Founder & CEO",
  worksFor: { "@id": "https://www.forhemit.com/#organization" },
  url: "https://www.forhemit.com/about",
  sameAs: [],
};

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://www.forhemit.com/about",
  mainEntity: { "@id": "https://www.forhemit.com/about#stefano-stokes" },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
      />
      {/* Group A rebuild (D149–D158): the page is an ordered list of
          shared modules rendered from ./content.ts — the legacy
          AboutPageClient and its section components are retired.
          URL, metadata, and structured data are unchanged (D245). */}
      <main id="main" tabIndex={-1}>
        <ModuleRenderer modules={aboutContent.modules} />
      </main>
    </>
  );
}
