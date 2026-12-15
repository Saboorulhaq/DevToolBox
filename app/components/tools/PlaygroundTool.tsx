"use client";

import { useEffect, useState } from "react";

type Props = { onCopy: (value: string) => void };

const starterHtml = `<h1>Hello, DevToolbox!</h1>
<button id="btn">Click me</button>
<p id="out"></p>`;
const starterCss = `body {
  font-family: system-ui, sans-serif;
  text-align: center;
  padding: 24px;
}
h1 { color: #663399; }
button { padding: 8px 16px; font-size: 1rem; }`;
const starterJs = `let clicks = 0;
document.getElementById("btn").addEventListener("click", () => {
  clicks++;
  document.getElementById("out").textContent = "Clicked " + clicks + " time(s)";
});`;

function buildDocument(html: string, css: string, js: string) {
  // "</script" inside user JS would end our script tag early.
  const safeJs = js.replace(/<\/script/gi, "<\\/script");
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
${css}
</style>
</head>
<body>
${html}
<script>
${safeJs}
</script>
</body>
</html>`;
}

export default function PlaygroundTool({ onCopy }: Props) {
  const [html, setHtml] = useState(starterHtml);
  const [css, setCss] = useState(starterCss);
  const [js, setJs] = useState(starterJs);
  const [auto, setAuto] = useState(true);
  const [doc, setDoc] = useState(() => buildDocument(starterHtml, starterCss, starterJs));

  // Debounced live preview.
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setDoc(buildDocument(html, css, js)), 400);
    return () => clearTimeout(t);
  }, [html, css, js, auto]);

  return (
    <div className="tool-content">
      <div className="three-fields">
        <label>
          HTML
          <textarea value={html} onChange={(e) => setHtml(e.target.value)} spellCheck={false} />
        </label>
        <label>
          CSS
          <textarea value={css} onChange={(e) => setCss(e.target.value)} spellCheck={false} />
        </label>
        <label>
          JAVASCRIPT
          <textarea value={js} onChange={(e) => setJs(e.target.value)} spellCheck={false} />
        </label>
      </div>

      <div className="button-row">
        <button className="primary" onClick={() => setDoc(buildDocument(html, css, js))}>
          Run
        </button>
        <button className="secondary" onClick={() => onCopy(buildDocument(html, css, js))}>
          Copy full HTML
        </button>
        <button
          className="secondary"
          onClick={() => {
            setHtml("");
            setCss("");
            setJs("");
          }}
        >
          Clear
        </button>
        <label className="check-inline">
          <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} />
          Auto-run
        </label>
      </div>

      <div className="section-line">
        <b>Preview</b>
        <span>Runs in a sandboxed frame</span>
      </div>
      {/* No allow-same-origin: the preview code cannot touch this site. */}
      <iframe className="preview-frame" title="Preview" sandbox="allow-scripts allow-modals" srcDoc={doc} />
    </div>
  );
}
