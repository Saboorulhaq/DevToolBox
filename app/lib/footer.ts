import type { ToolId } from "./types";

/**
 * A footer link has three possible states:
 *  - toolId  -> links to that tool's own page
 *  - href    -> normal link ("/about" or "https://...")
 *  - neither -> shown as dimmed "coming soon" text (not clickable)
 *
 * To activate a placeholder later, just add a `toolId` or `href` to it.
 */
export type FooterLink = {
  label: string;
  href?: string;
  toolId?: ToolId;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

export const footerColumns: FooterColumn[] = [
  {
    title: "Popular",
    links: [
      { label: "Epoch & Unix Timestamp Conversion Tools", toolId: "epoch" },
      { label: "RegEx Testing", toolId: "regex" },
      { label: "URL Encode/Decode" },
      { label: "MD5 Hash Generator" },
      { label: "JSON Formatter & Beautifier" },
      { label: "HEX to RGB Color Converter", toolId: "hex-rgb" },
      { label: "CSS Fonts", toolId: "css-fonts" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Web Dev", href: "/tools/webdev" },
      { label: "Conversion", href: "/tools/conversion" },
      { label: "Encode / Decode" },
      { label: "Formatters" },
      { label: "Internet" },
    ],
  },
  {
    title: "DevToolbox",
    links: [
      { label: "About", href: "/about" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Contact", href: "/contact" },
      {
        label: "GitHub",
        href: "https://github.com/Saboorulhaq/DevToolBox",
      },
    ],
  },
];