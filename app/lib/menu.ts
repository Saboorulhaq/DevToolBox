import { tools, toolPath } from "./tools";
import { conversionTools, conversionPath } from "./conversion-tools";

export type MenuItem = { label: string; href?: string; icon?: string };
export type MenuColumn = { title: string; items: MenuItem[] };
export type MenuCategory = {
  id: string;
  label: string;
  columns: MenuColumn[];
};

const webDev: MenuCategory = {
  id: "web-dev",
  label: "Web Dev",
  columns: [{ title: "", items: tools.map((t) => ({ label: t.name, href: toolPath(t) })) }],
};

const conversionGroups = [
  { id: "data", title: "Data" },
  { id: "numbers", title: "Numbers" },
  { id: "strings", title: "Strings" },
] as const;

const conversion: MenuCategory = {
  id: "conversion",
  label: "Conversion",
  columns: conversionGroups.map(({ id, title }) => ({
    title,
    items: conversionTools
      .filter((tool) => tool.group === id)
      .map((tool) => ({ label: tool.name, href: conversionPath(tool.slug) })),
  })),
};

export const menu: MenuCategory[] = [
  webDev,
  conversion,
  {
    id: "encode-decode",
    label: "Encode / Decode",
    columns: [
      { title: "Encoding", items: [{ label: "URL Encode/Decode" }, { label: "Base64 Encode/Decode" }, { label: "HTML Entities Escape" }] },
      { title: "Hashing", items: [{ label: "MD5 Hash Generator" }, { label: "SHA-256 Hash Generator" }] },
    ],
  },
  {
    id: "formatters",
    label: "Formatters",
    columns: [
      { title: "Formatters", items: [{ label: "JSON Formatter & Beautifier" }, { label: "XML Formatter" }, { label: "SQL Formatter" }] },
      { title: "Minifiers", items: [{ label: "CSS Minifier" }, { label: "JavaScript Minifier" }, { label: "HTML Minifier" }] },
    ],
  },
  {
    id: "internet",
    label: "Internet",
    columns: [{ title: "Network", items: [{ label: "IP Address Lookup" }, { label: "DNS Lookup" }, { label: "HTTP Header Checker" }] }],
  },
];
