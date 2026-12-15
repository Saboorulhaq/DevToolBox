"use client";

import { useMemo, useState } from "react";

type Props = { onCopy: (value: string) => void };

type Stack = { name: string; css: string; kind: "Sans-serif" | "Serif" | "Monospace" | "Display" | "Cursive" };

const stacks: Stack[] = [
  { name: "Arial", css: 'Arial, "Helvetica Neue", Helvetica, sans-serif', kind: "Sans-serif" },
  { name: "Helvetica", css: '"Helvetica Neue", Helvetica, Arial, sans-serif', kind: "Sans-serif" },
  { name: "Verdana", css: "Verdana, Geneva, sans-serif", kind: "Sans-serif" },
  { name: "Tahoma", css: "Tahoma, Verdana, Segoe, sans-serif", kind: "Sans-serif" },
  { name: "Trebuchet MS", css: '"Trebuchet MS", "Lucida Grande", "Lucida Sans Unicode", sans-serif', kind: "Sans-serif" },
  { name: "Segoe UI", css: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif', kind: "Sans-serif" },
  { name: "Gill Sans", css: '"Gill Sans", "Gill Sans MT", Calibri, sans-serif', kind: "Sans-serif" },
  { name: "System UI", css: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', kind: "Sans-serif" },
  { name: "Times New Roman", css: '"Times New Roman", Times, Baskerville, Georgia, serif', kind: "Serif" },
  { name: "Georgia", css: "Georgia, Times, serif", kind: "Serif" },
  { name: "Palatino", css: '"Palatino Linotype", Palatino, "Book Antiqua", serif', kind: "Serif" },
  { name: "Garamond", css: "Garamond, Baskerville, Georgia, serif", kind: "Serif" },
  { name: "Cambria", css: "Cambria, Georgia, serif", kind: "Serif" },
  { name: "Courier New", css: '"Courier New", Courier, monospace', kind: "Monospace" },
  { name: "Lucida Console", css: '"Lucida Console", Monaco, monospace', kind: "Monospace" },
  { name: "Consolas", css: 'Consolas, "Lucida Console", Monaco, monospace', kind: "Monospace" },
  { name: "UI Monospace", css: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace', kind: "Monospace" },
  { name: "Impact", css: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif', kind: "Display" },
  { name: "Arial Black", css: '"Arial Black", Gadget, sans-serif', kind: "Display" },
  { name: "Brush Script", css: '"Brush Script MT", "Brush Script Std", cursive', kind: "Cursive" },
  { name: "Comic Sans", css: '"Comic Sans MS", "Comic Sans", cursive', kind: "Cursive" },
];

const kinds = ["All", "Sans-serif", "Serif", "Monospace", "Display", "Cursive"] as const;

export default function CssFontsTool({ onCopy }: Props) {
  const [sample, setSample] = useState("The quick brown fox jumps over the lazy dog 0123456789");
  const [size, setSize] = useState(24);
  const [kind, setKind] = useState<(typeof kinds)[number]>("All");
  const [selected, setSelected] = useState(stacks[0].name);

  const list = useMemo(() => stacks.filter((s) => kind === "All" || s.kind === kind), [kind]);
  const current = stacks.find((s) => s.name === selected) ?? stacks[0];

  return (
    <div className="tool-content">
      <label className="field-label">
        SAMPLE TEXT
        <input value={sample} onChange={(e) => setSample(e.target.value)} />
      </label>

      <div className="slider-list">
        <label>
          <span>
            Font size <b>{size}px</b>
          </span>
          <input type="range" min="10" max="64" value={size} onChange={(e) => setSize(+e.target.value)} />
        </label>
      </div>

      <div className="chip-row">
        {kinds.map((k) => (
          <button key={k} className={`chip ${kind === k ? "on" : ""}`} onClick={() => setKind(k)}>
            {k}
          </button>
        ))}
      </div>

      <div className="font-list">
        {list.map((s) => (
          <button
            key={s.name}
            className={`font-row ${selected === s.name ? "picked" : ""}`}
            onClick={() => setSelected(s.name)}
          >
            <small>
              {s.name} · {s.kind}
            </small>
            <span style={{ fontFamily: s.css, fontSize: size }}>{sample || "Type some text above"}</span>
          </button>
        ))}
      </div>

      <div className="selected-color">
        <div className="selected-info">
          <small>SELECTED FONT STACK</small>
          <strong>{current.name}</strong>
          <code>{`font-family: ${current.css};`}</code>
        </div>
        <button className="primary small" onClick={() => onCopy(`font-family: ${current.css};`)}>
          Copy CSS
        </button>
      </div>

      <p className="hint">
        These are system fonts, so they render with whatever is installed on your device — the
        fallbacks in each stack are what make them reliable across platforms.
      </p>
    </div>
  );
}
