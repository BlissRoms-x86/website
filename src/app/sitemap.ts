import type { MetadataRoute } from "next";

import { pageRoutes } from "@/config/routes";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pageRoutes).map((path) => ({ url: new URL(path, site.url).href }));
}
