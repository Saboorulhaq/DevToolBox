import { renderOgImage, OG_SIZE, OG_TYPE } from "../../lib/og";
import { conversionTools } from "../../lib/conversion-tools";
export const alt = "DevToolbox conversion tools";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "CATEGORY",
    title: "Conversion Tools",
    subtitle: `${conversionTools.length} free online converters`,
  });
}
