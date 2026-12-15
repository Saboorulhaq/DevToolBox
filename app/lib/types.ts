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

export type Tool = {
  id: ToolId;
  name: string;
  description: string;
  icon: string;
};
