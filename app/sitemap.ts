import type { MetadataRoute } from "next";
import { tools, toolPath } from "./lib/tools";
import { conversionTools, conversionPath } from "./lib/conversion-tools";
import { SITE_URL } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, priority: 1 },
    { url: `${SITE_URL}/tools/webdev`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/tools/conversion`, lastModified: now, priority: 0.8 },
    ...conversionTools.map((tool) => ({
      url: `${SITE_URL}${conversionPath(tool.slug)}`,
      lastModified: now,
      priority: 0.85,
    })),
    ...tools.map((t) => ({
      url: `${SITE_URL}${toolPath(t)}`,
      lastModified: now,
      priority: 0.9,
    })),
    { url: `${SITE_URL}/about`, lastModified: now, priority: 0.3 },
    { url: `${SITE_URL}/privacy`, lastModified: now, priority: 0.3 },
    { url: `${SITE_URL}/contact`, lastModified: now, priority: 0.3 },
  ];
}
