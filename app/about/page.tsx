import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import { pageMetadata } from "../lib/seo";
import { JsonLd, breadcrumbLd } from "../lib/jsonld";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "DevToolbox is a set of free, fast developer tools. Most run entirely in your browser, so your text and files stay on your device.",
  path: "/about",
  brand: true,
});

export default function AboutPage() {
  return (
    <main className="shell">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <article className="about">
        <h1>About</h1>
        <p className="about-lead">
          DevToolbox is a small set of everyday tools for developers and
          designers. Each one does a single job, quickly.
        </p>
        <p>
          Most tools run in your browser, so the text, files and images you use
          with them stay on your device and are never uploaded. The exception is
          the Website Speed Test: the URL you enter is sent to our server so it
          can fetch the page.
        </p>
        <p>
          Read the <Link href="/privacy">Privacy Policy</Link> for details, or
          get in touch on the <Link href="/contact">Contact page</Link>.
        </p>

        <Link className="about-link" href="/tools/webdev">
          Open the tools →
        </Link>
      </article>
    </main>
  );
}
