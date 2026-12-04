import type { PageDefinition } from "@forhemit/shared/modules";

/**
 * The Contact page (Group A, D93, D159–D170). The page-specific
 * ruling stands: Contact keeps its graphic hero (D93), and the
 * working form — ContactPageClient with ContactFormExperience — is
 * preserved exactly (fields, submission endpoint, and the proven
 * form → Convex → Resend routing are untouched), wrapped between the
 * shared chrome and the module-composed block below. The modules in
 * this file render AFTER the wrapped form.
 */
export const contactContent: PageDefinition = {
  modules: [
    {
      id: "reach-us",
      type: "prose",
      background: "band",
      props: {
        eyebrow: "Visit / connect",
        heading: "Prefer to talk?",
        paragraphs: [
          "Call (510) 405-4330, Monday to Friday, 9 to 5 Pacific. Messages are answered usually within one business day.",
          "Forhemit is in San Francisco, CA. Every conversation is confidential, and nothing about your company leaves the room.",
        ],
      },
    },
  ],
};
