import { renderOgImage, OG_SIZE, OG_TYPE } from "../../lib/og";
import { tools } from "../../lib/tools";
export const alt = "DevToolbox web development tools";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "CATEGORY",
    title: "Web Development Tools",
    subtitle: `${tools.length} free online tools`,
  });
}
