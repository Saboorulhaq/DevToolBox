import { renderOgImage, OG_SIZE, OG_TYPE } from "../../../lib/og";
import { getToolBySlug } from "../../../lib/tools";

export { generateStaticParams } from "./page";

export const alt = "DevToolbox web development tool";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  return renderOgImage({
    eyebrow: "WEB DEVELOPMENT TOOL",
    title: tool?.name ?? "Web Development Tools",
    subtitle: "Free online tool",
  });
}
