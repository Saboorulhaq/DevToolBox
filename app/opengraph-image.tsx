import { renderOgImage, OG_SIZE, OG_TYPE } from "./lib/og";

export const alt = "DevToolbox: free online developer tools";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "YOUR EVERYDAY DEVELOPER TOOLKIT",
    title: "Free Online Developer Tools",
    subtitle: "Useful tools. Less busywork.",
  });
}
