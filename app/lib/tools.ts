import type { Tool, ToolGroup } from "./types";

/** Every tool lives at /tools/<category>/<tool-name>. */
export const TOOLS_PATH = "/tools";
export const WEBDEV_PATH = `${TOOLS_PATH}/webdev`;

// Order matches the sidebar of the reference site.
export const tools: Tool[] = [
  {
    id: "playground",
    slug: "html-css-js-playground",
    group: "Code & Text",
    name: "HTML/JS/CSS Playground",
    description:
      "Write HTML, CSS and JavaScript and see the result instantly in a sandboxed live preview.",
    icon: "</>",
  },
  {
    id: "html-colors",
    slug: "html-color-codes",
    group: "Colors & Fonts",
    name: "HTML Color Codes",
    description:
      "Browse popular HTML color names, HEX values and RGB codes. Select a color to preview and copy its values.",
    icon: "▦",
  },
  {
    id: "css-fonts",
    slug: "css-fonts",
    group: "Colors & Fonts",
    name: "CSS Fonts",
    description:
      "Preview common web-safe CSS font stacks with your own sample text and copy the font-family rule.",
    icon: "Aa",
  },
  {
    id: "diff",
    slug: "online-diff-tool",
    group: "Code & Text",
    name: "Online Diff Tool",
    description:
      "Compare two text blocks, highlight added and removed lines, and copy a merged result.",
    icon: "⇄",
  },
  {
    id: "favicon",
    slug: "favicon-generator",
    group: "Images & Server",
    name: "Favicon.ico & App Icon Generator",
    description:
      "Turn one image into favicon.ico plus PNG app icons in all the common sizes, with the HTML to use them.",
    icon: "★",
  },
  {
    id: "hex-rgb",
    slug: "hex-to-rgb-color-converter",
    group: "Colors & Fonts",
    name: "HEX to RGB Color Converter",
    description:
      "Convert a HEX color value into RGB and HSL values with a live color preview.",
    icon: "◉",
  },
  {
    id: "htaccess",
    slug: "htaccess-generator",
    group: "Images & Server",
    name: ".htaccess Generator",
    description:
      "Build an Apache .htaccess file: redirects, HTTPS, www rules, caching, compression and access control.",
    icon: "⚙",
  },
  {
    id: "image-editor",
    slug: "online-image-editor",
    group: "Images & Server",
    name: "Online Image Editor",
    description:
      "Upload an image, adjust brightness and contrast, rotate it, then download the result.",
    icon: "▧",
  },
  {
    id: "regex",
    slug: "regex-testing",
    group: "Code & Text",
    name: "RegEx Testing",
    description:
      "Test JavaScript regular expressions with live match highlighting, capture groups and replace.",
    icon: ".*",
  },
  {
    id: "color-explorer",
    slug: "rgb-hex-color-explorer",
    group: "Colors & Fonts",
    name: "RGB & HEX Color Explorer",
    description:
      "Explore a color by changing its RGB channels or HEX value and previewing the result.",
    icon: "◈",
  },
  {
    id: "rgb-hex",
    slug: "rgb-to-hex-color-converter",
    group: "Colors & Fonts",
    name: "RGB to HEX Color Converter",
    description:
      "Convert RGB values (0–255) into a HEX color code with a live preview.",
    icon: "◐",
  },
  {
    id: "sprite",
    slug: "css-sprite-generator",
    group: "Images & Server",
    name: "CSS Sprite Generator",
    description:
      "Combine several images into one sprite sheet and get the matching CSS for every image.",
    icon: "▤",
  },
  {
    id: "epoch",
    slug: "epoch-unix-timestamp-conversion-tools",
    group: "Code & Text",
    name: "Epoch & Unix Timestamp Conversion Tools",
    description:
      "Convert Unix timestamps to dates and dates to timestamps, in your time zone and UTC.",
    icon: "⏱",
  },
  {
    id: "speed-test",
    slug: "website-speed-test",
    group: "Images & Server",
    name: "Website Speed Test",
    description:
      "Measure a page's response time, size, compression, caching and redirects.",
    icon: "⚡",
  },
  {
    id: "permissions",
    slug: "permissions-calculator",
    group: "Code & Text",
    name: "Permissions Calculator",
    description:
      "Calculate Unix chmod permissions: tick read/write/execute boxes or enter an octal value.",
    icon: "🔒",
  },
];

export const toolGroups: ToolGroup[] = [
  "Colors & Fonts",
  "Code & Text",
  "Images & Server",
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function toolPath(tool: Pick<Tool, "slug">): string {
  return `${WEBDEV_PATH}/${tool.slug}`;
}
