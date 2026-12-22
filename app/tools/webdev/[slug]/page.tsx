import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "../../../components/Breadcrumbs";
import ToolRunner from "../../../components/ToolRunner";
import { LogoMark } from "../../../components/Logo";
import ToolGuide from "../../../components/ToolGuide";
import { getToolBySlug, tools, toolPath, WEBDEV_PATH } from "../../../lib/tools";
import { guides } from "../../../lib/guides";
import { SITE_NAME, SITE_URL } from "../../../lib/site";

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
  return {
    title: { absolute: title },
    description: guide.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: { absolute: title },
      description: guide.seoDescription,
      url: path,
    },
    twitter: {
      card: "summary",
      title: { absolute: title },
      description: guide.seoDescription,
    },
  };
}

function jsonLd(data: unknown) {
  // Escape "<" so the JSON can never close the script tag.
  return JSON.stringify(data).replace(/</g, "\\u003c");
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
  const url = `${SITE_URL}${toolPath(tool)}`;

  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: tool.name,
      url,
      description: guide.seoDescription,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Web Dev",
          item: `${SITE_URL}${WEBDEV_PATH}`,
        },
        { "@type": "ListItem", position: 3, name: tool.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <main className="shell">
      {structured.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(data) }}
        />
      ))}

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
