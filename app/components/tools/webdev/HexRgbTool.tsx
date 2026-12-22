"use client";

import { useMemo, useState } from "react";
import { hexToRgb, rgbToHex, rgbToHsl } from "../../../lib/color-utils";

type Props = { onCopy: (value: string) => void };

export default function HexRgbTool({ onCopy }: Props) {
  const [hex, setHex] = useState("#663399");
  const rgb = useMemo(() => hexToRgb(hex), [hex]);

  return (
    <div className="tool-content">
      <label className="field-label">
        HEX COLOR CODE
        <input
          value={hex}
          onChange={(e) => setHex(e.target.value)}
          placeholder="#663399"
          spellCheck={false}
        />
      </label>

      {rgb ? (
        <>
          <div
            className="color-preview"
            style={{ background: rgbToHex(rgb.r, rgb.g, rgb.b) }}
          />
          <div className="value-grid">
            <div><small>RED</small><strong>{rgb.r}</strong></div>
            <div><small>GREEN</small><strong>{rgb.g}</strong></div>
            <div><small>BLUE</small><strong>{rgb.b}</strong></div>
            <div><small>HEX</small><strong>{rgbToHex(rgb.r, rgb.g, rgb.b)}</strong></div>
          </div>
          <div className="button-row">
            <button
              className="secondary"
              onClick={() => onCopy(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`)}
            >
              Copy RGB
            </button>
            <button
              className="primary"
              onClick={() => onCopy(rgbToHex(rgb.r, rgb.g, rgb.b))}
            >
              Copy HEX
            </button>
          </div>
          <p className="hint">HSL: {rgbToHsl(rgb.r, rgb.g, rgb.b)}</p>
        </>
      ) : (
        <p className="error">
          Enter a valid 3- or 6-digit HEX value, such as #663399.
        </p>
      )}
    </div>
  );
}
