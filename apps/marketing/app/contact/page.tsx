import type { Metadata } from "next";
import { Suspense } from "react";
import { ModuleRenderer } from "@forhemit/shared/modules";
import { ContactPageClient } from "./ContactPageClient";
import { contactContent } from "./content";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Start the free assessment or send a message. Your answers are confidential, saved for review by Stefano Stokes, and never shared.",
};

export default function ContactPage() {
  return (
    <main id="main" tabIndex={-1}>
      {/* Group A (D93): Contact keeps its graphic hero and the working
          form exactly as they are — ContactPageClient (with
          ContactFormExperience) is wrapped, unaltered, between the
          shared chrome and the module-composed block from
          ./content.ts. Form fields, submission endpoint, and routing
          are untouched. */}
      <Suspense
        fallback={
          <div className="contact-page-outer" style={{ minHeight: "40vh" }} aria-busy="true" />
        }
      >
        <ContactPageClient />
      </Suspense>
      <ModuleRenderer modules={contactContent.modules} />
    </main>
  );
}
