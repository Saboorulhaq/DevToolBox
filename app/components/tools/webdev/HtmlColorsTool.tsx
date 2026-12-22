"use client";

import { useState } from "react";
import { palette } from "../../../lib/color-utils";

type Props = { onCopy: (value: string) => void };

export default function HtmlColorsTool({ onCopy }: Props) {
  const [selectedColor, setSelectedColor] = useState("#663399");

  return (
    <div className="tool-content">
      <div className="section-line">
        <b>HTML color palette</b>
        <span>{palette.length} popular colors</span>
      </div>

      <div className="palette-grid">
        {palette.map(([name, value]) => (
          <button
            className={`swatch ${selectedColor === value ? "picked" : ""}`}
            key={name}
            onClick={() => setSelectedColor(value)}
          >
            <span style={{ background: value }} />
            <b>{name}</b>
            <small>{value}</small>
          </button>
        ))}
      </div>

      <div className="selected-color">
        <div className="big-swatch" style={{ background: selectedColor }} />
        <div className="selected-info">
          <small>SELECTED COLOR</small>
          <strong>
            {palette.find((p) => p[1] === selectedColor)?.[0] ?? "Custom color"}
          </strong>
          <code>{selectedColor}</code>
        </div>
        <button className="primary small" onClick={() => onCopy(selectedColor)}>
          Copy HEX
        </button>
      </div>

      <p className="hint">
        Select any swatch to preview its color and copy its HEX code.
      </p>
    </div>
  );
}
