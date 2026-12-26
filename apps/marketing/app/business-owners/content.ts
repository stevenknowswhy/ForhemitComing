import type { PageDefinition } from "@forhemit/shared/modules";

/**
 * The Business Owners landing (Group A rebuild, D214). Copy is
 * sourced from the current page in the repo and conformed to the
 * canonical facts:
 * - The screen: $3M+ revenue, 20+ verifiable U.S. employees,
 *   profitable; post-close availability 4–12 months, on call, not
 *   hands-on.
 * - The Self Guided standard line and the stewardship line from the
 *   current page stay, word for word.
 * - The five founder FAQs carry over verbatim.
 * - CONFORMED: the legacy "Who this touches" owner column promised
 *   that a named person "leads your transition" — copy never promises
 *   a specific person performs a step, so that column is rewritten to
 *   the offer itself. The legacy intake-modal CTA is replaced by the
 *   one canonical call to action (D163).
 */
export const businessOwnersContent: PageDefinition = {
  modules: [
    {
      id: "hero",
      type: "hero",
      props: {
        image: { src: "/images/home/hero-encounter.webp", alt: "" },
        headline: "You built it. Your people can own it.",
        subline:
          "This page is for founders weighing what comes next. It covers who qualifies, how the tax treatment works, what you risk, and what your life looks like after close.",
        cta: { label: "Schedule an introductory call", href: "/contact" },
      },
    },
    {
      id: "how-it-works-answer",
      type: "prose",
      props: {
        eyebrow: "For owners",
        heading: "How do I sell my business to my employees?",
        paragraphs: [
          "You sell to your employees by selling to a trust created for them — an ESOP. An independent valuation sets the price. A bank lends part of it, you carry a note for the rest, and the company repays both from its own profits. Your people never write personal checks. Forhemit builds the whole purchase in 120 days from Documents-Ready.",
        ],
      },
    },
    {
      id: "who-qualifies",
      type: "prose",
      background: "band",
      props: {
        eyebrow: "The screen",
        heading: "Who qualifies",
        paragraphs: [
          "The screen is the same one we apply to every business: $3M or more in revenue, 20 or more verifiable U.S. employees, and profitable. After closing, you stay available for 4 to 12 months — on call, not working hands-on.",
          "If the fit is wrong, we say so at the start — and name what would have to change. An employee-ownership sale has to work financially: the price is full, independently set, and the tax treatment is real. But the reason this path exists is the part no spreadsheet settles — the people who gave the company their best twenty years, the name on the building staying the name on the building, and a business that remains independent and rooted where it was built.",
        ],
      },
    },
    {
      id: "stages",
      type: "steps",
      props: {
        eyebrow: "The path",
        heading: "120 days, in four defined stages",
        lede: "The whole route from first review to a company your employees own outright — with the fee and the tax treatment stated in writing before you commit.",
        steps: [
          {
            label: "Month 1",
            title: "Readiness & Valuation",
            body: "We start by understanding the business you have built — its financials, its people, its culture, and what you want the next chapter to look like. If the fit is wrong, we say so now, not in month three.",
          },
          {
            label: "Month 2",
            title: "Structure & Financing",
            body: "The transaction is designed: the ESOP acquires 100% of the company, the seller note and outside financing are fitted together, and the tax treatment, including Section 1042 where it applies, is worked through with your own tax advisor before anything is signed.",
          },
          {
            label: "Month 3",
            title: "Legal & Compliance",
            body: "Paperwork is where transitions succeed or quietly fail. Plan documents, the trust, and the trustee relationship are put in place to satisfy the Department of Labor and the IRS — and to withstand scrutiny years later.",
          },
          {
            label: "Month 4",
            title: "Close & Handover",
            body: "The sale closes. Shares move to the trust, employees become owners, and your 4-to-12-month transition availability begins — on call, not working hands-on.",
          },
        ],
      },
    },
    {
      id: "who-this-touches",
      type: "columns",
      background: "band",
      props: {
        eyebrow: "One transition, three groups",
        heading: "Who this touches",
        lede: "One transition, three groups whose interests have to be served at once.",
        columns: [
          {
            title: "For the Owner (You)",
            body: "A full-price exit at independent fair market value, on a written 120-day roadmap — and after close, your availability is on call for 4 to 12 months, not hands-on. You decide and sign at every step.",
          },
          {
            title: "For the Employees",
            body: "Shares in the company, held in the ESOP trust and allocated to their individual accounts over time, on top of their regular pay. They do not buy in and they do not take on the company's debts.",
          },
          {
            title: "For Your Advisory Team",
            body: "Your CPA and tax counsel confirm the treatment for your situation — we work alongside them, never instead of them. The fee document and the 120-Day Roadmap are provided at assessment, so your advisors see the same numbers you do.",
          },
        ],
      },
    },
    {
      id: "offers",
      type: "prose",
      props: {
        eyebrow: "The offers",
        heading: "The other offer, and what follows the close",
        paragraphs: [
          "Prefer to run it yourself? The Self Guided Transition Service is $3,000 one-time — the complete toolkit for your transition, credited in full toward Custom or Managed if you move up within 12 months.",
          "Stewardship after closing: Managed clients pay an Annual Stewardship Fee of 2.5% of EBITDA for 12–24 months. The annual stewardship check-in is $2,500, credited in full toward the first-year fee on a Managed upgrade within 12 months.",
        ],
        link: { label: "See pricing and the guarantee", href: "/pricing" },
      },
    },
    {
      id: "faqs",
      type: "faqRows",
      props: {
        eyebrow: "Questions",
        heading: "Asked by founders, answered straight.",
        lede: "The five questions every founder asks first.",
        items: [
          {
            question: "Do I have to sell 100% of the company?",
            answer:
              "Forhemit's model is a 100% transition — the full company moves into employee ownership. That completeness is what unlocks the strongest tax treatment, the cleanest financing, and an unambiguous new chapter for the business. If a partial sale fits you better, we will tell you honestly and point you to advisors who do that work.",
          },
          {
            question: "How is the price for my company set?",
            answer:
              "By an independent, qualified appraiser engaged for the transaction — never by Forhemit and never by you alone. The trustee reviews the valuation on behalf of employees and must conclude the price is no more than fair market value. That independence protects you as much as it protects them: the price can be defended to the IRS, the DOL, and your own family.",
          },
          {
            question: "What is the Section 1042 deferral, in plain terms?",
            answer:
              "If your company is a C corporation and the ESOP ends up owning at least 30% of the company, Section 1042 of the tax code lets you defer the capital-gains tax on the sale — potentially indefinitely — by reinvesting the proceeds in qualified replacement property. On a lifetime's worth of gains, that deferral can be worth more than a nominally higher offer from a taxable buyer. Your tax advisor confirms how it applies to you; we structure the deal so it can.",
          },
          {
            question: "Am I personally guaranteeing anything?",
            answer:
              "Our standard is no personal guarantees — a term sheet demanding one is flagged as off-standard. Financing is carried by the transaction structure and the company's future earnings — that is precisely why the business must be profitable and of sufficient scale to qualify.",
          },
          {
            question: "What do my employees actually receive?",
            answer:
              "Shares in the company, held in the ESOP trust and allocated to their individual accounts over time, on top of their regular pay. They do not buy in and they do not take on the company's debts. As the company performs and the acquisition financing is repaid, the value of what they hold grows — which is the point: the people doing the work share in what the work creates.",
          },
        ],
      },
    },
    {
      id: "closing",
      type: "closingPanel",
      props: {
        eyebrow: "Get in touch",
        heading: "Find out whether your business qualifies.",
        body: "Five questions. Two minutes. Free and confidential — we only ask for your contact details at the end if you want your results. If the fit is wrong, you will hear that from us first, along with what might fit better.",
        cta: { label: "Schedule an introductory call", href: "/contact" },
        microcopy:
          "Discuss your company's ESOP suitability. Prefer to talk? Call (510) 405-4330.",
        image: { src: "/images/home/hero.jpg", alt: "" },
      },
    },
  ],
};
