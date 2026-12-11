export type ToolId =
  | "html-colors"
  | "diff"
  | "hex-rgb"
  | "image-editor"
  | "color-explorer";

export type Tool = {
  id: ToolId;
  name: string;
  description: string;
  icon: string;
};
