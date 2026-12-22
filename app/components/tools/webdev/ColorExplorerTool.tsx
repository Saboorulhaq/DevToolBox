"use client";

import { useMemo, useState } from "react";
import { hexToRgb, rgbToHex } from "../../../lib/color-utils";

type Props = { onCopy: (value: string) => void };

export default function ColorExplorerTool({ onCopy }: Props) {
  const [hex, setHex] = useState("#663399");
  const rgb = useMemo(() => hexToRgb(hex), [hex]);

  return (
    <div className="tool-content">
      {rgb && (
        <div
          className="explorer-preview"
          style={{ background: rgbToHex(rgb.r, rgb.g, rgb.b) }}
        />
      )}

      <label className="field-label">
        HEX VALUE
        <input
          value={hex}
          onChange={(e) => setHex(e.target.value)}
          placeholder="#663399"
        />
      </label>

      {rgb ? (
        <>
          <div className="slider-list">
            {(["r", "g", "b"] as const).map((channel, i) => (
              <label key={channel}>
                <span>
                  {channel.toUpperCase()} <b>{rgb[channel]}</b>
                </span>
                <input
                  type="range"
                  min="0"
                  max="255"
                  value={rgb[channel]}
                  onChange={(e) =>
                    setHex(
                      rgbToHex(
                        i === 0 ? +e.target.value : rgb.r,
                        i === 1 ? +e.target.value : rgb.g,
                        i === 2 ? +e.target.value : rgb.b,
                      ),
                    )
                  }
                />
              </label>
            ))}
          </div>

          <div className="explorer-values">
            <span>HEX <b>{rgbToHex(rgb.r, rgb.g, rgb.b)}</b></span>
            <span>RGB <b>{`(${rgb.r}, ${rgb.g}, ${rgb.b})`}</b></span>
          </div>

          <button
            className="primary"
            onClick={() =>
              onCopy(
                `${rgbToHex(rgb.r, rgb.g, rgb.b)} | rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
              )
            }
          >
            Copy color values
          </button>
        </>
      ) : (
        <p className="error">Enter a valid HEX color.</p>
      )}

      <p className="hint">
        Change the HEX value or move the RGB sliders to explore colors
        interactively.
      </p>
    </div>
  );
}
