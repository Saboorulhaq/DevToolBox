import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { LogoMark } from "../../components/Logo";
import { conversionTools, conversionPath } from "../../lib/conversion-tools";
import { pageMetadata } from "../../lib/seo";
import { JsonLd, breadcrumbLd } from "../../lib/jsonld";

export const metadata: Metadata = pageMetadata({
  title: "Online Conversion Tools",
  description: "Free online converters for CSV, JSON, XML, binary, decimal, hexadecimal, octal, text and data sizes.",
  path: "/tools/conversion",
  brand: true,
});
const groups = [{ id: "data", title: "Data" }, { id: "numbers", title: "Numbers" }, { id: "strings", title: "Strings" }] as const;
export default function ConversionIndex() {
  return <main className="shell">
    <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Conversion", path: "/tools/conversion" }])} />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Conversion" }]} />
    <section className="panel">
      <div className="panel-head"><div><div className="category">CATEGORY</div><h1>Conversion Tools</h1><p>Convert data formats, number bases and strings with free browser-based utilities.</p></div></div>
      {groups.map((group) => <div className="tool-group" key={group.id}><h2>{group.title}</h2><div className="tool-grid">
        {conversionTools.filter((tool) => tool.group === group.id).map((tool) => <Link className="tool-card" href={conversionPath(tool.slug)} key={tool.slug}><span className="tool-card-icon"><LogoMark size={22} /></span><strong>{tool.name}</strong><small>Free online {tool.name.toLowerCase()}.</small></Link>)}
      </div></div>)}
    </section>
  </main>;
}
