import type { PageDefinition } from "@forhemit/shared/modules";

/**
 * The homepage, as an ordered list of module instances (D96, D223).
 * Copy is the approved v8 preview's, verbatim, plus the rulings the
 * preview predated: the hero's one primary button (D83), the candor
 * paragraph inside Evidence (D115), the company names inside Evidence
 * (D120), and the LatestWriting strip fed by Education (D121 — kept a
 * compact strip because D124 caps the page at three content sections).
 * Order: Thoughts → Evidence → Options → Closing (D113).
 */
export const homepageContent: PageDefinition = {
  modules: [
    {
      id: "hero",
      type: "hero",
      props: {
        image: { src: "/images/home/hero.jpg", alt: "" },
        headline: "Every owner hears two options. There are three.",
        subline:
          "Selling a business you built is not only a financial decision. Here is what each path actually does — to the company, to the people, and to you.",
        cta: { label: "Schedule an introductory call", href: "/contact" },
      },
    },
    {
      id: "thoughts",
      type: "thoughts",
      props: {
        eyebrow: "The owner's view",
        heading: "What owners are thinking",
        thoughts: [
          {
            lead: "\"I'm not handing it to strangers.\"",
            body: "You spent thirty years building the name on the door. The usual exits end it: a competitor buys the list, a fund buys the cash flow, and the company becomes a line in someone else's portfolio. There is a buyer who already knows what the business is worth — the people inside it.",
            image: {
              src: "/images/home/hero.jpg",
              alt: "Example scene: the owner and machinists examining a part together",
            },
          },
          {
            lead: "\"My people are not a line item.\"",
            body: "In the usual sale, the crew who built this with you find out late, if at all — and the best of them leave first. Selling to your employees keeps the team, the name, and the culture in the building, and gives the people wages built on something more: ownership alongside them.",
            image: {
              src: "/images/home/factory.jpg",
              alt: "Example scene: inside a working factory",
            },
          },
          {
            lead: "\"Just show me the whole price.\"",
            body: "Every other path quotes a percentage and a mystery — success fees, hourly meters, costs that surface at closing. Here the fee is fixed, published, and in writing before you pay anything.",
            image: {
              src: "/images/home/tab-pe.webp",
              alt: "Example scene: an empty corporate boardroom",
            },
          },
        ],
        link: { label: "See the third option", href: "#options" },
      },
    },
    {
      id: "evidence",
      type: "prose",
      background: "band",
      props: {
        eyebrow: "The evidence",
        heading: "Proof, not promises",
        lede: "Don't take our word for any of it. Employee ownership has a fifty-year record, kept by the federal government and the universities that study it. The numbers are published — check them before you ever talk to us.",
        image: { src: "/images/home/factory.jpg", alt: "Inside a working factory" },
      },
    },
    {
      id: "evidence-stats",
      type: "statsRow",
      background: "band",
      spacing: "none",
      props: {
        stats: [
          {
            value: "6,411",
            label:
              "companies have sold to their employees through an ESOP — most of them private, like yours",
          },
          {
            value: "15.1M",
            label:
              "ESOP participants nationwide, building ownership alongside their wages",
          },
          { value: "Over $2.1T", label: "held in ESOP plan assets" },
        ],
        note: "National ESOP statistics — 2023 U.S. Department of Labor Form 5500 data, as compiled by the National Center for Employee Ownership. These describe ESOP companies generally, not Forhemit clients. Full notes & disclosures are linked in the footer.",
        image: { src: "/images/home/factory.jpg", alt: "Inside a working factory" },
      },
    },
    {
      id: "evidence-candor",
      type: "prose",
      background: "band",
      spacing: "none",
      props: {
        paragraphs: [
          "Forhemit is new. ESOPs are not. We have no client results to show you yet, and we won't pretend otherwise. What we offer instead is the whole price, the whole process, and the evidence — in writing, before you pay anything.",
        ],
      },
    },
    {
      id: "evidence-names",
      type: "namesGrid",
      background: "band",
      props: {
        heading:
          "Join the thousands of companies who have empowered their employees' economic future.",
        caption:
          "Examples of majority employee-owned companies from NCEO's Employee Ownership 150 — e.g., Publix Super Markets (260,000 employees), W.L. Gore (maker of Gore-Tex). These are examples of employee ownership, not Forhemit clients or endorsements.",
        names: [
          "Publix Super Markets",
          "WinCo Foods",
          "HDR, Inc.",
          "Burns & McDonnell",
          "W.L. Gore & Associates",
          "Scheels All Sports",
          "Davey Tree Expert",
          "King Arthur Baking",
          "Schreiber Foods",
          "Harps Food Stores",
          "KeHE Distributors",
          "Houchens Industries",
          "Amsted Industries",
          "Black & Veatch",
          "McCarthy Holdings",
          "Austin Industries",
          "Gensler",
          "Parsons",
          "HNTB",
          "CDM Smith",
          "Terracon",
          "PCL Construction",
          "Great Lakes Cheese",
          "Brookshire Grocery",
        ],
      },
    },
    {
      id: "latest-writing",
      type: "latestWriting",
      props: {
        eyebrow: "From Education",
        items: [
          { title: "What is an ESOP?", href: "/education/what-is-an-esop", meta: "Level 1" },
          { title: "What an ESOP is not", href: "/education/what-an-esop-is-not", meta: "Level 1" },
          { title: "Is my company ready?", href: "/education/is-my-company-ready", meta: "Level 2" },
        ],
      },
    },
    {
      id: "options",
      type: "photoTabs",
      props: {
        eyebrow: "Your options",
        heading: "Three ways out of the same business",
        intro:
          "Pick one to see what it does — to the company, to the people, and to you.",
        defaultTabId: "employees",
        tabs: [
          {
            id: "broker",
            label: "A broker or stranger",
            image: {
              src: "/images/home/tab-broker.webp",
              alt: "An empty machine shop at the end of the day",
            },
            rows: [
              {
                term: "The business",
                text: "Listed on the open market. The buyer is whoever bids — often a competitor, sometimes nobody.",
              },
              {
                term: "The people",
                text: "Your employees find out late, if at all. Key people often leave.",
              },
              {
                term: "Your role",
                text: "You negotiate against a stranger, then you are out — name, culture, and all.",
              },
            ],
          },
          {
            id: "private-equity",
            label: "Private equity",
            image: {
              src: "/images/home/tab-pe.webp",
              alt: "An empty corporate boardroom",
            },
            rows: [
              {
                term: "The business",
                text: "Bought to be improved and resold, usually within a few years. Costs are cut to fit the model.",
              },
              {
                term: "The people",
                text: "Jobs and locations are line items. Some stay; the plan rarely starts with them.",
              },
              {
                term: "Your role",
                text: "You may be asked to stay on, roll equity, or sign a personal guarantee.",
              },
            ],
          },
          {
            id: "employees",
            label: "Your employees",
            image: {
              src: "/images/home/hero.jpg",
              alt: "The owner and machinists examining a part together",
            },
            rows: [
              {
                term: "The business",
                text: "Becomes 100% employee-owned through an ESOP. The name on the door stays.",
              },
              {
                term: "The people",
                text: "The people who built it with you own it — and stay to run it.",
              },
              {
                term: "Your role",
                text: "You sell at a fair price, on a 120-day plan, with no personal guarantee.",
              },
            ],
          },
        ],
        plansLine:
          "Two ways to run the third option: Self Guided — $3,000, or Managed — from $75,000. The whole price of both is published, in writing.",
        plansLink: { label: "Compare the plans, side by side", href: "/pricing" },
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
