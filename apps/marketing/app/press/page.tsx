import type { Metadata } from "next";
import { ModuleRenderer } from "@forhemit/shared/modules";
import { pressContent } from "./content";

export const metadata: Metadata = {
  title: "Press & Media",
  alternates: { canonical: "/press" },
  description:
    "For journalists, podcast hosts and event organizers: Forhemit's boilerplate, spokesperson bio, topics and media contact.",
};

/**
 * /press — Press & Media page. Group A rebuild (D209): the page is an
 * ordered list of shared modules rendered from ./content.ts, built
 * only from the approved assets in
 * PR-GTM-PROFILE-COPY-PACK-2026-11-29.md plus the ruled key facts.
 * The legacy ink body sections are retired. URL and metadata are
 * unchanged (D245). No street address; no partner names (bench is by
 * role only, D7 B).
 */
export default function PressPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ModuleRenderer modules={pressContent.modules} />
    </main>
  );
}
