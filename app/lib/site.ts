// Set NEXT_PUBLIC_SITE_URL in your hosting environment (e.g. https://devtoolbox.dev).
// It is used for canonical URLs, the sitemap and social-share metadata.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://devtoolbox.example"
).replace(/\/$/, "");

export const SITE_NAME = "DevToolbox";
export const SITE_TAGLINE = "Free online developer utilities";
export const GITHUB_URL = "https://github.com/Saboorulhaq/DevToolBox";
