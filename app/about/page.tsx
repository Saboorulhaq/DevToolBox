import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";

export const metadata: Metadata = {
  title: "About",
  description:
    "DevToolbox is a small set of fast, private, browser-based developer tools.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="shell">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <article className="about">
        <h1>About</h1>
        <p className="about-lead">
          DevToolbox is a small set of everyday tools for developers and
          designers. Each one does a single job, quickly.
        </p>
        <p>
          Everything runs in your browser. Your text and images stay on your
          device and are never uploaded.
        </p>

        <Link className="about-link" href="/tools/webdev">
          Open the tools →
        </Link>
      </article>
    </main>
  );
}
