"use client";

import { useState } from "react";

type Props = { onCopy: (value: string) => void };

type Result = {
  finalUrl: string;
  redirects: { url: string; status: number }[];
  status: number;
  httpVersion: string;
  timings: {
    dnsMs: number;
    connectMs: number;
    tlsMs: number;
    ttfbMs: number;
    downloadMs: number;
    totalMs: number;
    withRedirectsMs: number;
  };
  sizes: { transferBytes: number; contentBytes: number; truncated: boolean };
  headers: {
    server: string | null;
    contentType: string | null;
    contentEncoding: string | null;
    cacheControl: string | null;
    expires: string | null;
    etag: string | null;
    lastModified: string | null;
    hsts: string | null;
  };
  page: {
    title: string;
    scripts: number;
    inlineScripts: number;
    stylesheets: number;
    images: number;
    lazyImages: number;
  } | null;
};

type Check = { level: "good" | "warn" | "bad"; text: string };

const fmtBytes = (n: number) => (n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1024 / 1024).toFixed(2)} MB`);

function analyse(r: Result): Check[] {
  const c: Check[] = [];
  const t = r.timings;

  c.push(
    t.ttfbMs < 200
      ? { level: "good", text: `Fast server response (${t.ttfbMs} ms to first byte).` }
      : t.ttfbMs < 600
        ? { level: "warn", text: `Server response is okay but could be faster (${t.ttfbMs} ms). Aim for under 200 ms.` }
        : { level: "bad", text: `Slow server response (${t.ttfbMs} ms). Check hosting, caching and database/query speed.` },
  );

  if (/html|css|javascript|json|xml|svg/i.test(r.headers.contentType ?? "")) {
    c.push(
      r.headers.contentEncoding
        ? { level: "good", text: `Compression is enabled (${r.headers.contentEncoding}), saving ${Math.max(0, Math.round((1 - r.sizes.transferBytes / Math.max(1, r.sizes.contentBytes)) * 100))}% of the transfer size.` }
        : { level: "bad", text: "The page is not compressed. Enable gzip or Brotli." },
    );
  }

  const cc = r.headers.cacheControl;
  c.push(
    cc || r.headers.expires
      ? { level: "good", text: `Caching headers present${cc ? ` (${cc})` : ""}.` }
      : { level: "warn", text: "No Cache-Control or Expires header on this response." },
  );

  if (r.redirects.length > 0) {
    c.push({
      level: r.redirects.length > 1 ? "bad" : "warn",
      text: `${r.redirects.length} redirect${r.redirects.length > 1 ? "s" : ""} before the final page. Each one adds a full round trip.`,
    });
  } else {
    c.push({ level: "good", text: "No redirects." });
  }

  if (r.finalUrl.startsWith("https:")) {
    c.push(r.headers.hsts ? { level: "good", text: "HTTPS with HSTS enabled." } : { level: "warn", text: "HTTPS is used, but no Strict-Transport-Security header." });
  } else {
    c.push({ level: "bad", text: "The final page is served over plain HTTP." });
  }

  if (r.sizes.contentBytes > 500 * 1024) {
    c.push({ level: "warn", text: `The HTML itself is large (${fmtBytes(r.sizes.contentBytes)}).` });
  }

  if (r.page) {
    const p = r.page;
    if (p.scripts > 15) c.push({ level: "warn", text: `${p.scripts} external scripts. Consider bundling or deferring some.` });
    if (p.stylesheets > 6) c.push({ level: "warn", text: `${p.stylesheets} stylesheets. Consider combining them.` });
    if (p.images > 5 && p.lazyImages === 0) c.push({ level: "warn", text: `${p.images} images and none use loading="lazy".` });
  }
  return c;
}

export default function SpeedTestTool({ onCopy }: Props) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function run() {
    if (!url.trim() || loading) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch(`/api/speed-test?url=${encodeURIComponent(url.trim())}`);
      const data = await res.json();
      if (!res.ok) setError(data.error ?? "The test failed.");
      else setResult(data as Result);
    } catch {
      setError("Could not reach the test service. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  const checks = result ? analyse(result) : [];
  const summary = result
    ? `${result.finalUrl} — status ${result.status}, TTFB ${result.timings.ttfbMs} ms, total ${result.timings.totalMs} ms, ${fmtBytes(result.sizes.transferBytes)} transferred`
    : "";

  return (
    <div className="tool-content">
      <div className="inline-form">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && run()}
          placeholder="https://example.com"
          spellCheck={false}
          inputMode="url"
        />
        <button className="primary" onClick={run} disabled={loading || !url.trim()}>
          {loading ? "Testing…" : "Test speed"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {result && (
        <>
          <div className="value-grid">
            <div>
              <small>STATUS</small>
              <strong>{result.status}</strong>
            </div>
            <div>
              <small>TIME TO FIRST BYTE</small>
              <strong>{result.timings.ttfbMs} ms</strong>
            </div>
            <div>
              <small>TOTAL TIME</small>
              <strong>{result.timings.totalMs} ms</strong>
            </div>
            <div>
              <small>TRANSFERRED</small>
              <strong>{fmtBytes(result.sizes.transferBytes)}</strong>
            </div>
            <div>
              <small>HTML SIZE</small>
              <strong>{fmtBytes(result.sizes.contentBytes)}</strong>
            </div>
            <div>
              <small>HTTP VERSION</small>
              <strong>{result.httpVersion}</strong>
            </div>
          </div>

          <div className="section-line">
            <b>Timing breakdown</b>
            <span>final request only</span>
          </div>
          <div className="result-table">
            <div><small>DNS LOOKUP</small><code>{result.timings.dnsMs} ms</code></div>
            <div><small>TCP CONNECT</small><code>{result.timings.connectMs} ms</code></div>
            {result.timings.tlsMs > 0 && <div><small>TLS HANDSHAKE</small><code>{result.timings.tlsMs} ms</code></div>}
            <div><small>WAITING (TTFB)</small><code>{result.timings.ttfbMs} ms</code></div>
            <div><small>DOWNLOAD</small><code>{result.timings.downloadMs} ms</code></div>
            {result.redirects.length > 0 && (
              <div><small>INCL. REDIRECTS</small><code>{result.timings.withRedirectsMs} ms</code></div>
            )}
          </div>

          <div className="section-line">
            <b>Findings</b>
          </div>
          <ul className="check-list">
            {checks.map((c, i) => (
              <li key={i} className={c.level}>
                <span>{c.level === "good" ? "✓" : c.level === "warn" ? "!" : "✕"}</span>
                {c.text}
              </li>
            ))}
          </ul>

          {result.redirects.length > 0 && (
            <>
              <div className="section-line">
                <b>Redirect chain</b>
              </div>
              <div className="result-table">
                {result.redirects.map((h, i) => (
                  <div key={i}>
                    <small>{h.status}</small>
                    <code>{h.url}</code>
                  </div>
                ))}
                <div>
                  <small>FINAL {result.status}</small>
                  <code>{result.finalUrl}</code>
                </div>
              </div>
            </>
          )}

          {result.page && (
            <>
              <div className="section-line">
                <b>Page contents</b>
                <span>{result.page.title || "(no title)"}</span>
              </div>
              <div className="value-grid">
                <div><small>SCRIPTS</small><strong>{result.page.scripts}</strong></div>
                <div><small>INLINE SCRIPTS</small><strong>{result.page.inlineScripts}</strong></div>
                <div><small>STYLESHEETS</small><strong>{result.page.stylesheets}</strong></div>
                <div><small>IMAGES</small><strong>{result.page.images}</strong></div>
              </div>
            </>
          )}

          <div className="button-row">
            <button className="secondary" onClick={() => onCopy(summary)}>
              Copy summary
            </button>
          </div>
        </>
      )}

      <p className="hint">
        This measures the page&apos;s HTML response from our server, not a full browser render, so images, scripts and
        layout time are not included. Results vary with the test server&apos;s location. Limited to 10 tests per minute.
      </p>
    </div>
  );
}
