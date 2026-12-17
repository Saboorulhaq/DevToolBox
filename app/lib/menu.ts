import { tools, toolPath, WEBDEV_PATH } from "./tools";

export type MenuItem = { label: string; href?: string; icon?: string };
export type MenuColumn = { title: string; items: MenuItem[] };
export type MenuCategory = {
  id: string;
  label: string;
  /** Page for the whole category; undefined while the category is not live. */
  href?: string;
  columns: MenuColumn[];
};

// Web Dev lists every real tool, grouped into columns.
const webDev: MenuCategory = {
  id: "web-dev",
  label: "Web Dev",
  href: WEBDEV_PATH,
  // One plain list of every tool, in the same order as app/lib/tools.ts.
  columns: [
    {
      title: "",
      items: tools.map((t) => ({ label: t.name, href: toolPath(t) })),
    },
  ],
};

// The other categories are on the roadmap. Items without an href are shown
// dimmed ("coming soon"). Give one an href when its page exists.
export const menu: MenuCategory[] = [
  webDev,
  {
    id: "conversion",
    label: "Conversion",
    columns: [
      {
        title: "Data",
        items: [
          { label: "CSV To JSON Converter" },
          { label: "JSON To CSV Converter" },
          { label: "XML To JSON Converter" },
        ],
      },
      {
        title: "Numbers",
        items: [
          { label: "Binary To Decimal Converter" },
          { label: "Hex To Decimal Converter" },
          { label: "Unit Converter" },
        ],
      },
      {
        title: "Strings",
        items: [
          { label: "Binary To String Converter" },
          { label: "Hex To String Converter" },
          { label: "Word Counter" },
        ],
      },
    ],
  },
  {
    id: "encode-decode",
    label: "Encode / Decode",
    columns: [
      {
        title: "Encoding",
        items: [
          { label: "URL Encode/Decode" },
          { label: "Base64 Encode/Decode" },
          { label: "HTML Entities Escape" },
        ],
      },
      {
        title: "Hashing",
        items: [
          { label: "MD5 Hash Generator" },
          { label: "SHA-256 Hash Generator" },
        ],
      },
    ],
  },
  {
    id: "formatters",
    label: "Formatters",
    columns: [
      {
        title: "Formatters",
        items: [
          { label: "JSON Formatter & Beautifier" },
          { label: "XML Formatter" },
          { label: "SQL Formatter" },
        ],
      },
      {
        title: "Minifiers",
        items: [
          { label: "CSS Minifier" },
          { label: "JavaScript Minifier" },
          { label: "HTML Minifier" },
        ],
      },
    ],
  },
  {
    id: "internet",
    label: "Internet",
    columns: [
      {
        title: "Network",
        items: [
          { label: "IP Address Lookup" },
          { label: "DNS Lookup" },
          { label: "HTTP Header Checker" },
        ],
      },
    ],
  },
];
