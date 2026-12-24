import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import { pageMetadata } from "../lib/seo";
import { JsonLd, breadcrumbLd } from "../lib/jsonld";
import { PRIVACY_UPDATED, privacyIntro, privacySections } from "../lib/legal";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How DevToolbox handles your data: most tools run in your browser, and the Website Speed Test sends the URL you enter to our server.",
  path: "/privacy",
  brand: true,
});

export default function PrivacyPage() {
  return (
    <main className="shell">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <article className="about legal">
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: {PRIVACY_UPDATED}</p>
        <p className="about-lead">{privacyIntro}</p>

        {privacySections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {section.email && (
              <p>
                Email: <a href={`mailto:${section.email}`}>{section.email}</a>
              </p>
            )}
            {section.link && (
              <p>
                <Link href={section.link.href}>{section.link.label} →</Link>
              </p>
            )}
          </section>
        ))}
      </article>
    </main>
  );
}
