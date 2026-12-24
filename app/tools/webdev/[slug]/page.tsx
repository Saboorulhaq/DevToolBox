import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "../../../components/Breadcrumbs";
import ToolRunner from "../../../components/ToolRunner";
import { LogoMark } from "../../../components/Logo";
import ToolGuide from "../../../components/ToolGuide";
import { getToolBySlug, tools, toolPath, WEBDEV_PATH } from "../../../lib/tools";
import { guides } from "../../../lib/guides";
import { JsonLd, breadcrumbLd, faqLd, webAppLd } from "../../../lib/jsonld";
import { pageMetadata } from "../../../lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  const guide = guides[tool.id];
  const path = toolPath(tool);
  // Each tool page gets its own <title>, e.g. "HTML Color Codes Online".
  const title = /\bonline\b/i.test(tool.name)
    ? tool.name
    : `${tool.name} Online`;
  return pageMetadata({
    title,
    description: guide.seoDescription,
    path,
  });
}

export default async function ToolPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const guide = guides[tool.id];
  const path = toolPath(tool);

  const structured = [
    webAppLd({ name: tool.name, path, description: guide.seoDescription }),
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Web Dev", path: WEBDEV_PATH },
      { name: tool.name, path },
    ]),
    faqLd(guide.faq),
  ];

  return (
    <main className="shell">
      <JsonLd data={structured} />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Web Dev", href: WEBDEV_PATH },
          { label: tool.name },
        ]}
      />

      <section className="panel">
        <div className="panel-head">
          <div>
            <div className="category">WEB DEVELOPMENT TOOL</div>
            <h1>{tool.name}</h1>
            <p>{tool.description}</p>
          </div>
          <div className="panel-icon" aria-hidden="true">
            <LogoMark size={36} />
          </div>
        </div>

        <ToolRunner id={tool.id} />
      </section>

      <ToolGuide tool={tool} guide={guide} />
    </main>
  );
}
