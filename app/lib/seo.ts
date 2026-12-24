import type { Metadata } from "next";
import { SITE_NAME } from "./site";

/**
 * Metadata for a normal page. Every page gets its OWN title and description for
 * search results, Open Graph (Facebook, LinkedIn...) and the Twitter/X card, so
 * shared links never fall back to the homepage text.
 *
 * `title` is the final title. Pass `brand: true` to add " | DevToolbox".
 * The share image comes from the opengraph-image / twitter-image files.
 */
export function pageMetadata({
  title,
  description,
  path,
  brand = false,
}: {
  title: string;
  description: string;
  path: string;
  brand?: boolean;
}): Metadata {
  const fullTitle = brand ? `${title} | ${SITE_NAME}` : title;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
