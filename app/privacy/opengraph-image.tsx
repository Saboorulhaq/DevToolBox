import { renderOgImage, OG_SIZE, OG_TYPE } from "../lib/og";

export const alt = "DevToolbox Privacy Policy";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "LEGAL",
    title: "Privacy Policy",
    subtitle: "How DevToolbox handles your data",
  });
}
