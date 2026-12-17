import type { MetadataRoute } from "next";
import { tools, toolPath } from "./lib/tools";
import { SITE_URL } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, priority: 1 },
    { url: `${SITE_URL}/tools/webdev`, lastModified: now, priority: 0.8 },
    ...tools.map((t) => ({
      url: `${SITE_URL}${toolPath(t)}`,
      lastModified: now,
      priority: 0.9,
    })),
    { url: `${SITE_URL}/about`, lastModified: now, priority: 0.3 },
  ];
}
