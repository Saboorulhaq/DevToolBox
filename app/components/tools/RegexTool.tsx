"use client";

import { Fragment, useMemo, useState } from "react";

type Props = { onCopy: (value: string) => void };

const FLAGS = [
  ["g", "global"],
  ["i", "ignore case"],
  ["m", "multiline"],
  ["s", "dotAll"],
  ["u", "unicode"],
  ["y", "sticky"],
] as const;

const MAX_MATCHES = 1000;

type MatchInfo = {
  index: number;
  text: string;
  groups: (string | undefined)[];
  named: Record<string, string | undefined> | undefined;
};

export default function RegexTool({ onCopy }: Props) {
  const [pattern, setPattern] = useState("(\\w+)@(\\w+)\\.com");
  const [flags, setFlags] = useState("gi");
  const [text, setText] = useState("Contact: alice@example.com, bob@test.com\nNot an email: hello@world.org");
  const [replacement, setReplacement] = useState("$2: $1");

  const result = useMemo(() => {
    if (pattern === "") return { error: "", matches: [] as MatchInfo[], truncated: false };
    try {
      // Always scan globally so we can list every match; the "g" flag the
      // user sees only changes what the replace preview does.
      const scanFlags = flags.includes("g") ? flags : flags + "g";
      const re = new RegExp(pattern, scanFlags);
      const matches: MatchInfo[] = [];
      let truncated = false;
      for (const m of text.matchAll(re)) {
        if (matches.length >= MAX_MATCHES) {
          truncated = true;
          break;
        }
        matches.push({
          index: m.index ?? 0,
          text: m[0],
          groups: m.slice(1),
          named: m.groups ? { ...m.groups } : undefined,
        });
        // matchAll already advances past empty matches.
      }
      return { error: "", matches, truncated };
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Invalid expression", matches: [] as MatchInfo[], truncated: false };
    }
  }, [pattern, flags, text]);

  const replaced = useMemo(() => {
    if (result.error || pattern === "") return "";
    try {
      return text.replace(new RegExp(pattern, flags), replacement);
    } catch {
      return "";
    }
  }, [pattern, flags, text, replacement, result.error]);

  // Split the test text into plain and highlighted segments.
  const segments = useMemo(() => {
    const out: { text: string; hit: boolean }[] = [];
    let pos = 0;
    for (const m of result.matches) {
      if (m.text === "" || m.index < pos) continue;
      if (m.index > pos) out.push({ text: text.slice(pos, m.index), hit: false });
      out.push({ text: m.text, hit: true });
      pos = m.index + m.text.length;
    }
    if (pos < text.length) out.push({ text: text.slice(pos), hit: false });
    return out;
  }, [result.matches, text]);

  function toggleFlag(f: string) {
    setFlags((cur) => (cur.includes(f) ? cur.replace(f, "") : cur + f));
  }

  return (
    <div className="tool-content">
      <label className="field-label">
        REGULAR EXPRESSION
        <div className="regex-line">
          <span>/</span>
          <input value={pattern} onChange={(e) => setPattern(e.target.value)} spellCheck={false} placeholder="pattern" />
          <span>/{flags}</span>
        </div>
      </label>

      <div className="chip-row">
        {FLAGS.map(([f, label]) => (
          <button key={f} className={`chip ${flags.includes(f) ? "on" : ""}`} onClick={() => toggleFlag(f)} title={label}>
            {f} <small>{label}</small>
          </button>
        ))}
      </div>

      {result.error && <p className="error">{result.error}</p>}

      <label className="field-label">
        TEST STRING
        <textarea value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
      </label>

      <div className="section-line">
        <b>Highlighted matches</b>
        <span>
          {result.matches.length}
          {result.truncated ? "+" : ""} match{result.matches.length === 1 ? "" : "es"}
        </span>
      </div>
      <pre className="regex-out">
        {segments.length === 0 ? " " : segments.map((s, i) => (s.hit ? <mark key={i}>{s.text}</mark> : <Fragment key={i}>{s.text}</Fragment>))}
      </pre>

      {result.matches.length > 0 && (
        <div className="match-list">
          {result.matches.slice(0, 50).map((m, i) => (
            <div className="match-item" key={i}>
              <div>
                <small>
                  MATCH {i + 1} · index {m.index}
                </small>
                <code>{m.text === "" ? "(empty match)" : m.text}</code>
              </div>
              {m.groups.map((g, gi) => (
                <div key={gi}>
                  <small>GROUP {gi + 1}</small>
                  <code>{g === undefined ? "undefined" : g}</code>
                </div>
              ))}
              {m.named &&
                Object.entries(m.named).map(([k, v]) => (
                  <div key={k}>
                    <small>NAMED “{k}”</small>
                    <code>{v === undefined ? "undefined" : v}</code>
                  </div>
                ))}
            </div>
          ))}
          {result.matches.length > 50 && <p className="hint">Showing the first 50 matches.</p>}
        </div>
      )}

      <label className="field-label">
        REPLACE WITH (use $1, $2, $&amp;, $&lt;name&gt;)
        <input value={replacement} onChange={(e) => setReplacement(e.target.value)} spellCheck={false} />
      </label>
      <pre className="regex-out">{replaced || " "}</pre>

      <div className="button-row">
        <button className="primary" onClick={() => onCopy(`/${pattern}/${flags}`)}>
          Copy /pattern/flags
        </button>
        <button className="secondary" onClick={() => onCopy(`new RegExp(${JSON.stringify(pattern)}, ${JSON.stringify(flags)})`)}>
          Copy as JavaScript
        </button>
        <button className="secondary" onClick={() => onCopy(replaced)} disabled={!replaced}>
          Copy replaced text
        </button>
      </div>

      <p className="hint">
        Uses your browser&apos;s JavaScript RegExp engine. Patterns with heavy nested repetition can be slow on long
        text.
      </p>
    </div>
  );
}
