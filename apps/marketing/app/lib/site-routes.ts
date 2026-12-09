/**
 * The site's route inventory — the single source both sitemaps read.
 * The XML sitemap (app/sitemap.ts, D247) generates its URL list from
 * SITE_PATHS, and the human sitemap page (/sitemap, D206) renders
 * SITE_ROUTE_GROUPS through the LinkGroups module. Add a public route
 * here and both sitemaps learn about it; app surfaces (admin, portal,
 * login, payment) are deliberately not public routes and stay out.
 */
export interface SiteRoute {
  path: string;
  label: string;
}

export interface SiteRouteGroup {
  heading: string;
  routes: SiteRoute[];
}

export const SITE_ROUTE_GROUPS: SiteRouteGroup[] = [
  {
    heading: "Marketing",
    routes: [
      { path: "", label: "Home" },
      { path: "/about", label: "About" },
      { path: "/press", label: "Press" },
      { path: "/blog", label: "Blog" },
      { path: "/contact", label: "Contact" },
      { path: "/faq", label: "FAQ" },
      { path: "/business-owners", label: "For business owners" },
      { path: "/benefits", label: "Benefits" },
      { path: "/four-month-path", label: "The four-month path" },
      { path: "/how-we-do-it-differently", label: "How we do it differently" },
      { path: "/the-exit-crisis", label: "The exit crisis" },
      { path: "/beyond-the-balance-sheet", label: "Beyond the balance sheet" },
      {
        path: "/how-employees-pay-for-the-company",
        label: "How employees pay for the company",
      },
    ],
  },
  {
    heading: "Plans & tools",
    routes: [
      { path: "/pricing", label: "Pricing" },
      { path: "/pricing/one-pager", label: "Pricing one-pager" },
      { path: "/assess", label: "AI Feasibility Assessment" },
      { path: "/free-tools", label: "Free tools" },
      { path: "/free-tools/cost-calculator", label: "Cost calculator" },
    ],
  },
  {
    heading: "Education",
    routes: [
      { path: "/education", label: "Education" },
      { path: "/education/start-here", label: "Start here" },
    ],
  },
  {
    heading: "Education · Level 1",
    routes: [
      { path: "/education/what-is-an-esop", label: "What is an ESOP?" },
      { path: "/education/what-an-esop-is-not", label: "What an ESOP is not" },
      { path: "/education/esop-vs-coops", label: "ESOPs vs co-ops" },
    ],
  },
  {
    heading: "Education · Level 2",
    routes: [
      { path: "/education/is-my-company-ready", label: "Is my company ready?" },
    ],
  },
  {
    heading: "Education · Reference",
    routes: [
      { path: "/education/glossary", label: "Glossary" },
      { path: "/education/for-professionals", label: "For professionals" },
    ],
  },
  {
    heading: "Professions",
    routes: [
      { path: "/brokers", label: "Brokers" },
      { path: "/accounting-firms", label: "Accounting firms" },
      { path: "/legal-practices", label: "Legal practices" },
      { path: "/wealth-managers", label: "Wealth managers" },
    ],
  },
  {
    heading: "Legal",
    routes: [
      { path: "/terms", label: "Terms of Use" },
      { path: "/privacy", label: "Privacy" },
      { path: "/opt-in", label: "Opt-in" },
      { path: "/disclosures", label: "Notes & Disclosures" },
      { path: "/sitemap", label: "Sitemap" },
    ],
  },
];

/** Every public path, in inventory order — the XML sitemap's list. */
export const SITE_PATHS: string[] = SITE_ROUTE_GROUPS.flatMap((group) =>
  group.routes.map((route) => route.path),
);
