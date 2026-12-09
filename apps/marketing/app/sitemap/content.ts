import type { PageDefinition } from "@forhemit/shared/modules";
import { SITE_ROUTE_GROUPS } from "../lib/site-routes";

/**
 * The human sitemap page (D206), rendered by the LinkGroups module.
 * Its groups are built from the route inventory (app/lib/site-routes)
 * — the same source the XML sitemap is generated from (D247) — so the
 * page can never drift from the site's actual public routes.
 */
export const sitemapContent: PageDefinition = {
  modules: [
    {
      id: "sitemap",
      type: "linkGroups",
      props: {
        eyebrow: "The whole site",
        heading: "Sitemap",
        groups: SITE_ROUTE_GROUPS.map((group) => ({
          heading: group.heading,
          links: group.routes.map((route) => ({
            label: route.label,
            href: route.path === "" ? "/" : route.path,
          })),
        })),
      },
    },
  ],
};
