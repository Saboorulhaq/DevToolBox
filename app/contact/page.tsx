import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import { pageMetadata } from "../lib/seo";
import { JsonLd, breadcrumbLd } from "../lib/jsonld";
import { CONTACT_EMAIL, CONTACT_PHONE, GITHUB_URL } from "../lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with DevToolbox: report a bug, ask a question or suggest a new tool.",
  path: "/contact",
  brand: true,
});

export default function ContactPage() {
  return (
    <main className="shell">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <article className="about legal">
        <h1>Contact</h1>
        <p className="about-lead">
          Questions, bug reports or an idea for a new tool? We would like to
          hear from you.
        </p>

        {CONTACT_EMAIL && (
          <section>
            <h2>Email</h2>
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </section>
        )}

        {CONTACT_PHONE && (
          <section>
            <h2>Phone</h2>
            <p>
              <a href={`tel:${CONTACT_PHONE.replace(/[^+\d]/g, "")}`}>
                {CONTACT_PHONE}
              </a>
            </p>
          </section>
        )}

        <section>
          <h2>Report a bug or suggest a tool</h2>
          <p>
            The quickest way is to open an issue on{" "}
            <a
              href={`${GITHUB_URL}/issues`}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            . Please say which tool you were using and what you expected to
            happen.
          </p>
        </section>

        <section>
          <h2>Before you write</h2>
          <p>
            Please do not send passwords or other private data. For questions
            about how your data is handled, see the{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </section>
      </article>
    </main>
  );
}
