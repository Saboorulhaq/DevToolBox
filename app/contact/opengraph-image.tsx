import { renderOgImage, OG_SIZE, OG_TYPE } from "../lib/og";

export const alt = "Contact DevToolbox";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "GET IN TOUCH",
    title: "Contact DevToolbox",
    subtitle: "Bug reports, questions and tool ideas",
  });
}
