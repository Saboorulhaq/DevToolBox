import { renderOgImage, OG_SIZE, OG_TYPE } from "../lib/og";

export const alt = "About DevToolbox";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "ABOUT",
    title: "About DevToolbox",
    subtitle: "Free, fast developer tools",
  });
}
