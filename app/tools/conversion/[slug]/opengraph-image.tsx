import { renderOgImage, OG_SIZE, OG_TYPE } from "../../../lib/og";
import { getConversionTool } from "../../../lib/conversion-tools";

export { generateStaticParams } from "./page";

export const alt = "DevToolbox conversion tool";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getConversionTool(slug);
  return renderOgImage({
    eyebrow: tool ? `${tool.group.toUpperCase()} CONVERSION TOOL` : "CONVERSION TOOL",
    title: tool?.name ?? "Conversion Tools",
    subtitle: "Free online tool",
  });
}
