import type { Metadata } from "next";
import Link from "next/link";
import LegacyHashRedirect from "./components/LegacyHashRedirect";
import { LogoMark } from "./components/Logo";
import { JsonLd, websiteLd } from "./lib/jsonld";
import { SITE_DESCRIPTION } from "./lib/site";
import { tools, toolPath, WEBDEV_PATH } from "./lib/tools";
import {
  conversionTools,
  conversionPath,
  getConversionTool,
} from "./lib/conversion-tools";

// The title, description and share image come from app/layout.tsx.
export const metadata: Metadata = { alternates: { canonical: "/" } };

const CONVERSION_PATH = "/tools/conversion";

const categories = [
  {
    name: "Web Dev",
    href: WEBDEV_PATH,
    count: tools.length,
    blurb:
      "Color converters, RegEx tester, diff tool, timestamp converter, favicon and .htaccess generators.",
  },
  {
    name: "Conversion",
    href: CONVERSION_PATH,
    count: conversionTools.length,
    blurb:
      "Convert CSV, JSON and XML, switch number bases, and encode, decode and clean up text.",
  },
];

function webTool(id: string, blurb: string) {
  const tool = tools.find((t) => t.id === id);
  if (!tool) throw new Error(`Unknown tool id on the homepage: ${id}`);
  return { name: tool.name, href: toolPath(tool), blurb };
}
function conversionTool(slug: string, blurb: string) {
  const tool = getConversionTool(slug);
  if (!tool) throw new Error(`Unknown conversion slug on the homepage: ${slug}`);
  return { name: tool.name, href: conversionPath(slug), blurb };
}

const popular = [
  webTool("epoch", "Turn Unix timestamps into dates and back, and see the current epoch time."),
  webTool("regex", "Test regular expressions with live match highlighting."),
  webTool("hex-rgb", "Convert HEX color codes to RGB and HSL."),
  webTool("diff", "Compare two texts and see what changed."),
  conversionTool("csv-to-json-converter", "Turn CSV rows into a JSON array."),
  conversionTool("json-to-csv-converter", "Turn a JSON array into CSV."),
  webTool("favicon", "Make favicon.ico and app icons from one image."),
  webTool("htaccess", "Build redirects, HTTPS and caching rules for Apache."),
];

export default function Home() {
  return (
    <main className="shell">
      <JsonLd data={websiteLd(SITE_DESCRIPTION)} />
      <LegacyHashRedirect />

      <section className="hero" id="top">
        <div className="eyebrow">YOUR EVERYDAY DEVELOPER TOOLKIT</div>
        <h1>Free Online Developer Tools</h1>
        <p className="hero-tagline">
          Useful tools. <span>Less busywork.</span>
        </p>
        <p className="hero-intro">
          DevToolbox is a collection of free tools for developers, designers and
          anyone who works with data: convert CSV, JSON and XML, change number
          bases, test regular expressions, translate Unix timestamps, generate
          favicons and more. There is nothing to install and no account to
          create. Most tools run entirely in your browser, so your text and
          files stay on your device. The one exception is the Website Speed
          Test, which sends the URL you enter to our server so it can fetch the
          page.
        </p>
        <div className="hero-actions">
          <Link className="explore" href={WEBDEV_PATH}>
            Browse Web Dev tools
          </Link>
          <Link className="explore explore-alt" href={CONVERSION_PATH}>
            Browse Conversion tools
          </Link>
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-categories">
        <h2 id="home-categories" className="section-title">
          Browse by category
        </h2>
        <div className="tool-grid">
          {categories.map((c) => (
            <Link className="tool-card" href={c.href} key={c.href}>
              <span className="tool-card-icon" aria-hidden="true">
                <LogoMark size={22} />
              </span>
              <strong>
                {c.name} · {c.count} tools
              </strong>
              <small>{c.blurb}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-popular">
        <h2 id="home-popular" className="section-title">
          Popular tools
        </h2>
        <div className="tool-grid">
          {popular.map((t) => (
            <Link className="tool-card" href={t.href} key={t.href}>
              <span className="tool-card-icon" aria-hidden="true">
                <LogoMark size={22} />
              </span>
              <strong>{t.name}</strong>
              <small>{t.blurb}</small>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
