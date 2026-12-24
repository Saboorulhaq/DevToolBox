import Link from "next/link";
import type { Tool } from "../lib/types";
import { PRIVACY_NOTE, type Guide } from "../lib/guides";

export default function ToolGuide({
  tool,
  guide,
}: {
  tool: Tool;
  guide: Guide;
}) {
  return (
    <section className="guide" aria-labelledby="how-to-use">
      <h2 id="how-to-use">How to use the {guide.shortName}</h2>

      <ol className="guide-steps">
        {guide.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      {guide.about.map((p) => (
        <p key={p}>{p}</p>
      ))}

      <h3>Tips for the {tool.name}</h3>
      <ul className="guide-tips">
        {guide.tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>

      <h3>Frequently asked questions</h3>
      <dl className="guide-faq">
        {guide.faq.map((item) => (
          <div key={item.q}>
            <dt>{item.q}</dt>
            <dd>{item.a}</dd>
          </div>
        ))}
      </dl>

      <p className="guide-privacy">
        {guide.privacyNote ?? PRIVACY_NOTE}
        {guide.privacyNote && (
          <>
            {" "}
            <Link href="/privacy">Read the Privacy Policy.</Link>
          </>
        )}
      </p>
    </section>
  );
}
