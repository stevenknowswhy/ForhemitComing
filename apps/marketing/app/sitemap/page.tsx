import type { Metadata } from "next";
import { ogMetadata } from "@/lib/og";
import { ModuleRenderer } from "@forhemit/shared/modules";
import { sitemapContent } from "./content";

export const metadata: Metadata = {
  title: "Sitemap",
  description:
    "Every public page on forhemit.com — the plans, the Education lessons, the profession pages, and the legal pages.",
  ...ogMetadata({
    file: "og-image.png",
    title: "Sitemap | Forhemit",
    description:
      "Every public page on forhemit.com — the plans, the Education lessons, the profession pages, and the legal pages.",
    path: "/sitemap",
  }),
};

export default function SitemapPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ModuleRenderer modules={sitemapContent.modules} />
    </main>
  );
}
