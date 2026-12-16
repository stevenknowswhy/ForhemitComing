import { MetadataRoute } from "next";
import { SITE_PATHS } from "./lib/site-routes";

const baseUrl = "https://www.forhemit.com";

/**
 * The XML sitemap, generated from the route inventory at build (D247).
 * The inventory (app/lib/site-routes.ts) is shared with the human
 * sitemap page at /sitemap (D206), so the two can never drift apart.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // No lastModified: stamping every route with the build date is a false
  // freshness signal, and crawlers discount the field when it is noise.
  // Omit it until per-route dates are available.
  return SITE_PATHS.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : 0.8,
  }));
}
