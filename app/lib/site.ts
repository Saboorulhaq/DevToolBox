// Set NEXT_PUBLIC_SITE_URL in your hosting environment (e.g. https://devtoolbox.dev).
// It is used for canonical URLs, the sitemap and social-share metadata.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://devtoolbox.example"
).replace(/\/$/, "");

export const SITE_NAME = "DevToolbox";

// Used for the homepage meta description and its structured data.
export const SITE_DESCRIPTION =
  "Free online developer tools: epoch & Unix timestamp converter, regex tester, HEX/RGB color converters, diff checker, .htaccess generator, favicon generator and more. Most tools run in your browser.";
export const SITE_TAGLINE = "Free online developer utilities";
export const GITHUB_URL = "https://github.com/Saboorulhaq/DevToolBox";

// DUMMY PLACEHOLDERS: replace these with your real details before going live.
// You can either edit the values below, or set the NEXT_PUBLIC_* variables in
// your hosting environment (they take priority over the values here).

// Public contact email (Privacy Policy and Contact page).
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@example.com";

// Public contact phone number (Contact page). Set to "" to hide it.
export const CONTACT_PHONE =
  process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+1 555 010 0100";

// Who runs the site (Privacy Policy).
export const OPERATOR_NAME =
  process.env.NEXT_PUBLIC_OPERATOR_NAME || "Jane Example";
export const OPERATOR_COUNTRY =
  process.env.NEXT_PUBLIC_OPERATOR_COUNTRY || "Exampleland";
