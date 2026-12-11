import type { Tool } from "./types";

export const tools: Tool[] = [
  {
    id: "html-colors",
    name: "HTML Color Codes",
    description:
      "Browse popular HTML color names, HEX values and RGB codes. Select a color to preview and copy its values.",
    icon: "▦",
  },
  {
    id: "diff",
    name: "Online Diff Tool",
    description:
      "Compare two text blocks, highlight added and removed lines, and copy a merged result.",
    icon: "⇄",
  },
  {
    id: "hex-rgb",
    name: "HEX to RGB Color Converter",
    description:
      "Convert a HEX color value into RGB and HSL values with a live color preview.",
    icon: "◉",
  },
  {
    id: "image-editor",
    name: "Online Image Editor",
    description:
      "Upload an image, adjust brightness and contrast, rotate it, then download the result.",
    icon: "▧",
  },
  {
    id: "color-explorer",
    name: "RGB & HEX Color Explorer",
    description:
      "Explore a color by changing its RGB channels or HEX value and previewing the result.",
    icon: "◈",
  },
];
