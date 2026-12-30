import type { MetadataRoute } from "next";
import { DESIGN_PROJECTS } from "@/data/design";
import { NAV_ITEMS, SITE_URL } from "@/data/site";

/** /sitemap.xml: the list of pages for search engines. Hidden design projects are left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    ...NAV_ITEMS.map(({ href }) => ({ url: SITE_URL + href })),
    ...DESIGN_PROJECTS.map(({ slug, updatedAt }) => ({
      url: `${SITE_URL}/design/${slug}`,
      lastModified: updatedAt,
    })),
  ];
}
