import type { PageDefinition } from "@forhemit/shared/modules";

/**
 * The About page (Group A rebuild, D149–D158):
 * - The ownership-income mission opens the page (D153).
 * - The founder statement is the saved section, verbatim, with the
 *   LinkedIn photo (D149, D151) — Stefano appears on About, never on
 *   the homepage. The photograph is the same LinkedIn image the
 *   legacy TeamSection carried.
 * - "Leave on your own terms" appears as the three prose columns
 *   (D150), verbatim from the moved-sections record.
 * - No other people appear — no team page (D152). The legacy
 *   TeamSection's "the person who leads your transition" promise is
 *   NOT carried over: copy never promises a specific person performs
 *   a step (canonical rule).
 * - Facts block: founded 2026 · San Francisco · PBC · ESOP-only (D154).
 * - "New firm. Built for speed." (ruling N1(a), 2026-11-22) stands
 *   alone after the competence evidence, before the closing CTA.
 * - The standard ClosingPanel closes the page (D158).
 */
export const aboutContent: PageDefinition = {
  modules: [
    {
      id: "hero",
      type: "hero",
      props: {
        image: { src: "/images/about/about-1.webp", alt: "" },
        headline: "The people who build a company should own a share of it.",
        subline:
          "Forhemit gives more people ownership income alongside wage income — because AI, automation and robotics are disrupting wage income, while ownership income is not being disrupted the same way.",
      },
    },
    {
      id: "mission",
      type: "prose",
      props: {
        eyebrow: "Why Forhemit exists",
        heading: "Ownership income, alongside wages",
        paragraphs: [
          "Most people earn one income: their wages. The owners of the company they work in earn a second one — ownership income — from the value their work creates. As automation puts pressure on the first, the second matters more, not less.",
          "Forhemit is a San Francisco firm that sells a business owner's company to its employees through an ESOP — a retirement-plan trust that buys the stock — as a managed, fixed-fee service. The owner sells at a fair price. The employees build an ownership stake over time without paying for it. The company they built together stays standing, under the people who know it best.",
        ],
      },
    },
    {
      id: "founder",
      type: "prose",
      background: "band",
      props: {
        eyebrow: "The founder",
        heading: "Ownership income, alongside wages.",
        paragraphs: [
          "I started Forhemit because wage income is being disrupted — by AI, automation and robotics — while ownership income is not. The people who build a company's value should own a share of it. An ESOP lets an owner sell to the people who know the business best, at a fair price, for a fixed fee — and lets those employees build ownership income alongside their wages.",
          "Stefano Stokes — Founder, Forhemit. San Francisco.",
        ],
        image: {
          src: "https://618ukecvpc.ufs.sh/f/ZsUJalzMdXfDMAmOxFsP54wZ3MdlKIGHYbcXi6ROrhpmgC1x",
          alt: "Stefano Stokes, founder. San Francisco.",
          // Portrait photo in a landscape frame: anchor the crop to
          // the top so the centre crop cannot cut the top of his head.
          focal: "top",
        },
      },
    },
    {
      id: "leave-on-your-own-terms",
      type: "columns",
      props: {
        eyebrow: "After the sale",
        heading: "Leave on your own terms, in your own time",
        columns: [
          {
            title: "You keep control",
            body: "On closing day, your title does not change: you remain CEO and Chairman of the Board — of a company now owned by the people who work in it.",
          },
          {
            title: "A roadmap you approve",
            body: "The handover follows a written roadmap: responsibilities move one by one, each step at a pace you set and sign off on. Nothing transfers by surprise.",
          },
          {
            title: "A timeline you choose",
            body: "Months or years — you step back when you are ready, staying on call, not on duty, while the employee-owners take the reins.",
          },
        ],
      },
    },
    {
      id: "facts",
      type: "statsRow",
      background: "band",
      props: {
        stats: [
          { value: "2026", label: "founded — we are new, and we say so" },
          { value: "PBC", label: "a California Public Benefit Corporation" },
          { value: "100%", label: "ESOP-only — every transition is a full employee buyout" },
        ],
        note: "Forhemit is based in San Francisco, California, and works with founder-led companies across the United States.",
      },
    },
    {
      id: "how-we-work",
      type: "columns",
      props: {
        eyebrow: "How we work",
        heading: "The competence is in the structure",
        columns: [
          {
            title: "We tell you if it's not a fit.",
            body: "If your business doesn't meet the standard, we say so at the start — and name what would have to change.",
          },
          {
            title: "The price is set independently.",
            body: "An independent appraiser sets fair market value — one who works for neither side. Neither Forhemit nor the owner sets the price.",
          },
          {
            title: "We stay after the close.",
            body: "After closing, we're available on call for 4 to 12 months — check-ins, introductions, and questions — while the new employee-owners settle in.",
          },
        ],
      },
    },
    {
      id: "new-firm",
      type: "prose",
      props: {
        heading: "New firm. Built for speed.",
        paragraphs: [
          "Forhemit was founded in 2026. We are new, and we say so — and new is why we're faster.",
          "A traditional employee-ownership transition can take 9 to 18 months. Ours is built differently: automation and AI move the paperwork, every professional knows their task and their deadline, and nothing waits weeks for a signature. Our roadmap runs 120 days from Documents-Ready.",
          "The company is new. The team is not. Your trustee, attorneys, and CPAs are vetted specialists who have done this work for years.",
          "You stay in control — we do the work with you, or you follow the roadmap on your own schedule.",
        ],
      },
    },
    {
      id: "closing",
      type: "closingPanel",
      props: {
        eyebrow: "Get in touch",
        heading: "Find out if the third option fits",
        body: "One conversation, with the whole price already on the table. No obligation, and nothing about your company leaves the room.",
        cta: { label: "Schedule an introductory call", href: "/contact" },
        microcopy:
          "Discuss your company's ESOP suitability. Prefer to talk? Call (510) 405-4330.",
        image: { src: "/images/home/hero.jpg", alt: "" },
      },
    },
  ],
};
