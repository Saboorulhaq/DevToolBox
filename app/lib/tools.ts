import type { Tool } from "./types";

// Order matches the sidebar of the reference site.
export const tools: Tool[] = [
  {
    id: "playground",
    name: "HTML/JS/CSS Playground",
    description:
      "Write HTML, CSS and JavaScript and see the result instantly in a sandboxed live preview.",
    icon: "</>",
  },
  {
    id: "html-colors",
    name: "HTML Color Codes",
    description:
      "Browse popular HTML color names, HEX values and RGB codes. Select a color to preview and copy its values.",
    icon: "▦",
  },
  {
    id: "css-fonts",
    name: "CSS Fonts",
    description:
      "Preview common web-safe CSS font stacks with your own sample text and copy the font-family rule.",
    icon: "Aa",
  },
  {
    id: "diff",
    name: "Online Diff Tool",
    description:
      "Compare two text blocks, highlight added and removed lines, and copy a merged result.",
    icon: "⇄",
  },
  {
    id: "favicon",
    name: "Favicon.ico & App Icon Generator",
    description:
      "Turn one image into favicon.ico plus PNG app icons in all the common sizes, with the HTML to use them.",
    icon: "★",
  },
  {
    id: "hex-rgb",
    name: "HEX to RGB Color Converter",
    description:
      "Convert a HEX color value into RGB and HSL values with a live color preview.",
    icon: "◉",
  },
  {
    id: "htaccess",
    name: ".htaccess Generator",
    description:
      "Build an Apache .htaccess file: redirects, HTTPS, www rules, caching, compression and access control.",
    icon: "⚙",
  },
  {
    id: "image-editor",
    name: "Online Image Editor",
    description:
      "Upload an image, adjust brightness and contrast, rotate it, then download the result.",
    icon: "▧",
  },
  {
    id: "regex",
    name: "RegEx Testing",
    description:
      "Test JavaScript regular expressions with live match highlighting, capture groups and replace.",
    icon: ".*",
  },
  {
    id: "color-explorer",
    name: "RGB & HEX Color Explorer",
    description:
      "Explore a color by changing its RGB channels or HEX value and previewing the result.",
    icon: "◈",
  },
  {
    id: "rgb-hex",
    name: "RGB to HEX Color Converter",
    description:
      "Convert RGB values (0–255) into a HEX color code with a live preview.",
    icon: "◐",
  },
  {
    id: "sprite",
    name: "CSS Sprite Generator",
    description:
      "Combine several images into one sprite sheet and get the matching CSS for every image.",
    icon: "▤",
  },
  {
    id: "epoch",
    name: "Epoch & Unix Timestamp Conversion Tools",
    description:
      "Convert Unix timestamps to dates and dates to timestamps, in your time zone and UTC.",
    icon: "⏱",
  },
  {
    id: "speed-test",
    name: "Website Speed Test",
    description:
      "Measure a page's response time, size, compression, caching and redirects.",
    icon: "⚡",
  },
  {
    id: "permissions",
    name: "Permissions Calculator",
    description:
      "Calculate Unix chmod permissions: tick read/write/execute boxes or enter an octal value.",
    icon: "🔒",
  },
];
