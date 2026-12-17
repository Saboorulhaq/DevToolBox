"use client";

import { useState } from "react";
import type { ToolId } from "../lib/types";

import HtmlColorsTool from "./tools/HtmlColorsTool";
import DiffTool from "./tools/DiffTool";
import HexRgbTool from "./tools/HexRgbTool";
import ImageEditorTool from "./tools/ImageEditorTool";
import ColorExplorerTool from "./tools/ColorExplorerTool";
import PlaygroundTool from "./tools/PlaygroundTool";
import CssFontsTool from "./tools/CssFontsTool";
import FaviconTool from "./tools/FaviconTool";
import HtaccessTool from "./tools/HtaccessTool";
import RegexTool from "./tools/RegexTool";
import RgbHexTool from "./tools/RgbHexTool";
import SpriteTool from "./tools/SpriteTool";
import EpochTool from "./tools/EpochTool";
import SpeedTestTool from "./tools/SpeedTestTool";
import PermissionsTool from "./tools/PermissionsTool";

function legacyCopy(value: string) {
  const el = document.createElement("textarea");
  el.value = value;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(el);
  return ok;
}

/** Renders one tool and owns the shared "copied" notice. */
export default function ToolRunner({ id }: { id: ToolId }) {
  const [notice, setNotice] = useState("");

  async function copy(value: string) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        setNotice("Copied to clipboard.");
        return;
      }
    } catch {
      // fall through to legacy path
    }
    setNotice(
      legacyCopy(value)
        ? "Copied to clipboard."
        : "Could not access clipboard; please copy manually.",
    );
  }

  return (
    <>
      {id === "html-colors" && <HtmlColorsTool onCopy={copy} />}
      {id === "diff" && <DiffTool onCopy={copy} />}
      {id === "hex-rgb" && <HexRgbTool onCopy={copy} />}
      {id === "image-editor" && <ImageEditorTool onNotice={setNotice} />}
      {id === "color-explorer" && <ColorExplorerTool onCopy={copy} />}
      {id === "playground" && <PlaygroundTool onCopy={copy} />}
      {id === "css-fonts" && <CssFontsTool onCopy={copy} />}
      {id === "favicon" && <FaviconTool onCopy={copy} onNotice={setNotice} />}
      {id === "htaccess" && <HtaccessTool onCopy={copy} onNotice={setNotice} />}
      {id === "regex" && <RegexTool onCopy={copy} />}
      {id === "rgb-hex" && <RgbHexTool onCopy={copy} />}
      {id === "sprite" && <SpriteTool onCopy={copy} onNotice={setNotice} />}
      {id === "epoch" && <EpochTool onCopy={copy} />}
      {id === "speed-test" && <SpeedTestTool onCopy={copy} />}
      {id === "permissions" && <PermissionsTool onCopy={copy} />}

      {notice && (
        <div className="notice" role="status">
          {notice}
          <button onClick={() => setNotice("")} aria-label="Dismiss">
            ×
          </button>
        </div>
      )}
    </>
  );
}
