"use client";

import { useState } from "react";
import type { ToolId } from "../lib/types";

import HtmlColorsTool from "./tools/webdev/HtmlColorsTool";
import DiffTool from "./tools/webdev/DiffTool";
import HexRgbTool from "./tools/webdev/HexRgbTool";
import ImageEditorTool from "./tools/webdev/ImageEditorTool";
import ColorExplorerTool from "./tools/webdev/ColorExplorerTool";
import PlaygroundTool from "./tools/webdev/PlaygroundTool";
import CssFontsTool from "./tools/webdev/CssFontsTool";
import FaviconTool from "./tools/webdev/FaviconTool";
import HtaccessTool from "./tools/webdev/HtaccessTool";
import RegexTool from "./tools/webdev/RegexTool";
import RgbHexTool from "./tools/webdev/RgbHexTool";
import SpriteTool from "./tools/webdev/SpriteTool";
import EpochTool from "./tools/webdev/EpochTool";
import SpeedTestTool from "./tools/webdev/SpeedTestTool";
import PermissionsTool from "./tools/webdev/PermissionsTool";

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
