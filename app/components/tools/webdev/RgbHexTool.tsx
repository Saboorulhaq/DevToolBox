"use client";

import { useState } from "react";
import { rgbToHex, rgbToHsl } from "../../../lib/color-utils";

type Props = { onCopy: (value: string) => void };

const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));

export default function RgbHexTool({ onCopy }: Props) {
  // Keep raw strings so the user can clear a field while typing.
  const [vals, setVals] = useState({ r: "102", g: "51", b: "153" });

  const parsed = (["r", "g", "b"] as const).map((k) => {
    const v = vals[k].trim();
    if (v === "" || !/^\d+$/.test(v)) return null;
    const n = Number(v);
    return n >= 0 && n <= 255 ? n : null;
  });
  const valid = parsed.every((n) => n !== null);
  const [r, g, b] = parsed.map((n) => n ?? 0);
  const hex = rgbToHex(r, g, b);

  function set(k: "r" | "g" | "b", v: string) {
    setVals((p) => ({ ...p, [k]: v }));
  }

  return (
    <div className="tool-content">
      <div className="three-inputs">
        {(["r", "g", "b"] as const).map((k, i) => (
          <label key={k} className="field-label">
            {["RED", "GREEN", "BLUE"][i]} (0–255)
            <input
              inputMode="numeric"
              value={vals[k]}
              onChange={(e) => set(k, e.target.value)}
              onBlur={() => {
                const n = Number(vals[k]);
                if (vals[k].trim() !== "" && !Number.isNaN(n)) set(k, String(clamp(n)));
              }}
            />
          </label>
        ))}
      </div>

      <div className="slider-list">
        {(["r", "g", "b"] as const).map((k, i) => (
          <label key={k}>
            <span>
              {k.toUpperCase()} <b>{[r, g, b][i]}</b>
            </span>
            <input type="range" min="0" max="255" value={[r, g, b][i]} onChange={(e) => set(k, e.target.value)} />
          </label>
        ))}
      </div>

      {valid ? (
        <>
          <div className="color-preview" style={{ background: hex }} />
          <div className="value-grid">
            <div>
              <small>HEX</small>
              <strong>{hex}</strong>
            </div>
            <div>
              <small>RGB</small>
              <strong>{`${r}, ${g}, ${b}`}</strong>
            </div>
            <div>
              <small>HSL</small>
              <strong style={{ fontSize: "1rem" }}>{rgbToHsl(r, g, b).slice(4, -1)}</strong>
            </div>
          </div>
          <div className="button-row">
            <button className="primary" onClick={() => onCopy(hex)}>
              Copy HEX
            </button>
            <button className="secondary" onClick={() => onCopy(`rgb(${r}, ${g}, ${b})`)}>
              Copy rgb()
            </button>
            <button className="secondary" onClick={() => onCopy(hex.toLowerCase())}>
              Copy lowercase
            </button>
          </div>
        </>
      ) : (
        <p className="error">Each value must be a whole number from 0 to 255.</p>
      )}
    </div>
  );
}
