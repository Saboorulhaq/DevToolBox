export type ToolId =
  | "playground"
  | "html-colors"
  | "css-fonts"
  | "diff"
  | "favicon"
  | "hex-rgb"
  | "htaccess"
  | "image-editor"
  | "regex"
  | "color-explorer"
  | "rgb-hex"
  | "sprite"
  | "epoch"
  | "speed-test"
  | "permissions";

export type ToolGroup = "Colors & Fonts" | "Code & Text" | "Images & Server";

export type Tool = {
  id: ToolId;
  slug: string;
  group: ToolGroup;
  name: string;
  description: string;
  icon: string;
};
