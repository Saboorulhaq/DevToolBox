import Link from "next/link";
import LegacyHashRedirect from "./components/LegacyHashRedirect";

export default function Home() {
  return (
    <main className="shell">
      <LegacyHashRedirect />

      <section className="hero" id="top">
        <div className="eyebrow">YOUR EVERYDAY DEVELOPER TOOLKIT</div>
        <h1>
          Useful tools.
          <br />
          <span>Less busywork.</span>
        </h1>
        <p>
          Simple, fast tools for colors, code, timestamps, images, server config
          and more. Free, private and always in your browser.
        </p>
        <Link className="explore" href="/tools/webdev">
          Explore tools →
        </Link>
      </section>
    </main>
  );
}
