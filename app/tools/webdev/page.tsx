import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { LogoMark } from "../../components/Logo";
import { tools, toolGroups, toolPath } from "../../lib/tools";

export const metadata: Metadata = {
  title: "Web Development Tools",
  description:
    "Free web development tools: color converters, regex tester, diff checker, .htaccess generator, favicon generator, Unix timestamp converter and more.",
  alternates: { canonical: "/tools/webdev" },
};

export default function WebDevIndex() {
  return (
    <main className="shell">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Web Dev" }]}
      />
      <section className="panel">
        <div className="panel-head">
          <div>
            <div className="category">CATEGORY</div>
            <h1>Web Development Tools</h1>
            <p>
              Everyday utilities for building and maintaining websites. Every
              tool runs in your browser, so your data stays on your device.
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
