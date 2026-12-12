import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";

export const metadata: Metadata = {
  title: "About — DevToolbox",
  description:
    "DevToolbox is a small set of fast, private, browser-based developer tools.",
};

export default function AboutPage() {
  return (
    <>
      <main className="shell">
        <header className="topbar">
          <Link className="brand" href="/">
            <span className="brandmark">DTB</span>
            <span>
              Dev<span className="accent">Toolbox</span>
            </span>
          </Link>

          <SearchBar />

          <nav>
            <Link href="/#tools">Tools</Link>
            <Link href="/about" aria-current="page" className="current">
              About
            </Link>
          </nav>
        </header>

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

          <Link className="about-link" href="/#tools">
            Open the tools →
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
