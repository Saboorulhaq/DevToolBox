import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { LogoMark } from "../../components/Logo";
import { tools, toolGroups, toolPath } from "../../lib/tools";
import { pageMetadata } from "../../lib/seo";
import { JsonLd, breadcrumbLd } from "../../lib/jsonld";

export const metadata: Metadata = pageMetadata({
  title: "Web Development Tools",
  description:
    "Free web development tools: color converters, regex tester, diff checker, .htaccess generator, favicon generator, Unix timestamp converter and more.",
  path: "/tools/webdev",
  brand: true,
});

export default function WebDevIndex() {
  return (
    <main className="shell">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Web Dev", path: "/tools/webdev" },
        ])}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Web Dev" }]}
      />
      <section className="panel">
        <div className="panel-head">
          <div>
            <div className="category">CATEGORY</div>
            <h1>Web Development Tools</h1>
            <p>
              Everyday utilities for building and maintaining websites. Most
              tools run in your browser, so your data stays on your device. The
              Website Speed Test is the exception: the URL you enter is sent to
              our server so it can fetch the page.
            </p>
          </div>
        </div>

        {toolGroups.map((group) => (
          <div className="tool-group" key={group}>
            <h2>{group}</h2>
            <div className="tool-grid">
              {tools
                .filter((t) => t.group === group)
                .map((tool) => (
                  <Link className="tool-card" href={toolPath(tool)} key={tool.id}>
                    <span className="tool-card-icon" aria-hidden="true">
                      <LogoMark size={22} />
                    </span>
                    <strong>{tool.name}</strong>
                    <small>{tool.description}</small>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
