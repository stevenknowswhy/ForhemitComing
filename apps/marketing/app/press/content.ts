import type { PageDefinition } from "@forhemit/shared/modules";

/**
 * The Press page (Group A rebuild, D209). Built ONLY from approved
 * assets: the short company boilerplate, Stefano's person bio and the
 * topic list in PR-GTM-PROFILE-COPY-PACK-2026-11-29.md (wording
 * approved by Stefano 2026-11-29), plus the ruled key facts (founded
 * 2026; 100% ESOP; fixed Managed fee $75K–$125K by EBITDA tier;
 * 120 days from Documents-Ready; $3,000 Self Guided). Section 1042 is
 * always stated as a deferral. No street address; no partner names;
 * no 3–5%; no "tax-free".
 */
export const pressContent: PageDefinition = {
  modules: [
    {
      id: "hero",
      type: "hero",
      props: {
        image: { src: "/images/home/factory.jpg", alt: "" },
        headline: "Press & Media",
        subline: "For journalists, podcast hosts and event organizers.",
      },
    },
    {
      id: "about-forhemit",
      type: "prose",
      props: {
        heading: "About Forhemit",
        paragraphs: [
          "Forhemit is a San Francisco firm that helps owners of profitable companies sell their business to their employees through a 100% ESOP — a fixed-fee, fully published price, and a 120-day path from documents-ready to close. Founded in 2026. We are new, and we say so. (510) 405-4330 · Stefano.stokes@forhemit.com · forhemit.com",
        ],
      },
    },
    {
      id: "spokesperson",
      type: "prose",
      spacing: "none",
      props: {
        eyebrow: "Spokesperson",
        heading: "Stefano Stokes, Founder & CEO",
        paragraphs: [
          "Stefano Stokes is the Founder & CEO of Forhemit, a San Francisco firm that helps business owners sell to their employees through 100% ESOP transitions. His work focuses on the exit bottleneck facing profitable small companies — most never sell at all — and on making the employee-ownership exit fixed-fee, transparent and fast: 120 days from documents-ready. Forhemit was founded in 2026.",
        ],
      },
    },
    {
      id: "topics",
      type: "columns",
      props: {
        eyebrow: "Topics",
        heading: "What he can speak to",
        lede: "The exit crisis nobody talks about: most profitable small businesses never sell — they close. What a 100% employee buyout (ESOP) does instead, what it actually costs, and why the fee is fixed and published.",
        columns: [
          {
            title: "The exit crisis",
            body: "Why ~9 in 10 small-business exits end in closure rather than a sale.",
          },
          {
            title: "How a 100% ESOP works",
            body: "How a 100% ESOP works in plain terms.",
          },
          {
            title: "Section 1042",
            body: "The §1042 tax deferral for eligible C-corp owners.",
          },
          {
            title: "The S-corp shield",
            body: "The S-corp ESOP tax shield.",
          },
          {
            title: "Documents-Ready",
            body: "What \"documents-ready\" means and why the clock runs 120 days from there.",
          },
          {
            title: "Before any exit conversation",
            body: "What owners should line up before any exit conversation.",
          },
        ],
      },
    },
    {
      id: "key-facts",
      type: "statsRow",
      background: "band",
      props: {
        stats: [
          { value: "2026", label: "founded — San Francisco, California" },
          {
            value: "100%",
            label: "ESOP transitions — employees own the whole company",
          },
          {
            value: "$75K–$125K",
            label: "fixed Managed fee, by EBITDA tier — published, never a percentage",
          },
        ],
        note: "120 days from Documents-Ready to close. Self Guided is $3,000, one time — and the full $3,000 is credited toward Custom or Managed within 12 months. Forhemit was founded in 2026. We are new, and we say so.",
      },
    },
    {
      id: "media-contact",
      type: "prose",
      props: {
        heading: "Media contact",
        paragraphs: ["(510) 405-4330 · forhemit.com/about"],
        link: {
          label: "Stefano.stokes@forhemit.com",
          href: "mailto:Stefano.stokes@forhemit.com",
        },
      },
    },
  ],
};
