import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { LogoMark } from "../../../components/Logo";
import ConversionTool from "../../../components/ConversionTool";
import { conversionTools, getConversionTool, conversionPath } from "../../../lib/conversion-tools";
import { pageMetadata } from "../../../lib/seo";
import ToolGuide from "../../../components/ToolGuide";
import { conversionDescriptions, conversionGuides } from "../../../lib/conversion-guides";
import { moreGuides } from "../../../lib/conversion-guides-more";
import { JsonLd, breadcrumbLd, faqLd, webAppLd } from "../../../lib/jsonld";

type Params = { slug: string };
export function generateStaticParams(): Params[] {
  return conversionTools.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = getConversionTool(slug);
  if (!tool) return {};
  const description = conversionDescriptions[slug];
  return pageMetadata({
    title: `${tool.name} Online`,
    description,
    path: conversionPath(slug),
  });
}
export default async function ConversionToolPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const tool = getConversionTool(slug);
  if (!tool) notFound();
  const path = conversionPath(slug);
  const guide = conversionGuides[slug] ?? moreGuides[slug];
  return (
    <main className="shell">
      <JsonLd
        data={[
          webAppLd({ name: tool.name, path, description: conversionDescriptions[slug] }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Conversion", path: "/tools/conversion" },
            { name: tool.name, path },
          ]),
          ...(guide ? [faqLd(guide.faq)] : []),
        ]}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Conversion", href: "/tools/conversion" }, { label: tool.name }]} />
      <section className="panel">
        <div className="panel-head">
          <div><div className="category">{tool.group.toUpperCase()} CONVERSION TOOL</div><h1>{tool.name}</h1><p>Convert your data quickly and securely. Everything runs locally in your browser.</p></div>
          <div className="panel-icon" aria-hidden="true"><LogoMark size={36} /></div>
        </div>
        <ConversionTool slug={slug} />
      </section>
      {guide ? (
        <ToolGuide tool={tool} guide={guide} />
      ) : (
        <p className="guide-privacy">Your data never leaves your browser. Conversions run locally on your device.</p>
      )}
    </main>
  );
}
