import { MetadataRoute } from "next";
const baseUrl = "https://www.forhemit.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    "",
    "/about",
    "/press",
    "/pricing",
    "/pricing/one-pager",
    "/assess",
    "/blog",
    "/contact",
    "/faq",
    "/education",
    "/education/start-here",
    "/education/what-is-an-esop",
    "/education/what-an-esop-is-not",
    "/education/esop-vs-coops",
    "/education/is-my-company-ready",
    "/education/glossary",
    "/education/for-professionals",
    "/free-tools",
    "/free-tools/cost-calculator",
    "/business-owners",
    "/four-month-path",
    "/benefits",
    "/how-we-do-it-differently",
    "/brokers",
    "/accounting-firms",
    "/legal-practices",
    "/wealth-managers",
    "/the-exit-crisis",
    "/beyond-the-balance-sheet",
    "/how-employees-pay-for-the-company",
    "/privacy",
    "/terms",
    "/opt-in",
  ];

  const lastModified = new Date();

  const staticEntries = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : 0.8,
  }));

  return staticEntries;
}
