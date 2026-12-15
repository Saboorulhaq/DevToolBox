"use client";

import { useEffect, useState } from "react";
import { tools } from "./lib/tools";
import type { ToolId } from "./lib/types";
import Link from "next/link";

import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import HtmlColorsTool from "./components/tools/HtmlColorsTool";
import DiffTool from "./components/tools/DiffTool";
import HexRgbTool from "./components/tools/HexRgbTool";
import ImageEditorTool from "./components/tools/ImageEditorTool";
import ColorExplorerTool from "./components/tools/ColorExplorerTool";
import PlaygroundTool from "./components/tools/PlaygroundTool";
import CssFontsTool from "./components/tools/CssFontsTool";
import FaviconTool from "./components/tools/FaviconTool";
import HtaccessTool from "./components/tools/HtaccessTool";
import RegexTool from "./components/tools/RegexTool";
import RgbHexTool from "./components/tools/RgbHexTool";
import SpriteTool from "./components/tools/SpriteTool";
import EpochTool from "./components/tools/EpochTool";
import SpeedTestTool from "./components/tools/SpeedTestTool";
import PermissionsTool from "./components/tools/PermissionsTool";

export default function Home() {
  const [active, setActive] = useState<ToolId>("html-colors");
  const [notice, setNotice] = useState("");
  const [groupOpen, setGroupOpen] = useState(false);

  const current = tools.find((tool) => tool.id === active) ?? tools[0];

  // Deep links such as /#diff (used by the search bar on other pages).
  useEffect(() => {
    const match = tools.find((t) => t.id === window.location.hash.slice(1));
    if (match) {
      setActive(match.id);
      setGroupOpen(true);
      document.getElementById("tools")?.scrollIntoView();
    }
  }, []);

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

  function chooseTool(id: ToolId) {
    setActive(id);
    setNotice("");
  }

  // Used by the footer and the search bar: open the tool, expand the
  // sidebar group, and scroll to it.
  function openTool(id: ToolId) {
    chooseTool(id);
    setGroupOpen(true);
    document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <main className="shell">
        <header className="topbar">
          <a className="brand" href="#top">
            <span className="brandmark">DTB</span>
            <span>
              Dev<span className="accent">Toolbox</span>
            </span>
          </a>
          <SearchBar onSelectTool={openTool} />
          <nav>
            <a href="#tools">Tools</a>
            <Link href="/about">About</Link>
          </nav>
          <span className="top-pill">
            <i /> Free online utilities
          </span>
        </header>

        <section className="hero" id="top">
          <div className="eyebrow">YOUR EVERYDAY DEVELOPER TOOLKIT</div>
          <h1>
            Useful tools.
            <br />
            <span>Less busywork.</span>
          </h1>
          <p>
            Simple, fast tools for colors, code, timestamps, images, server
            config and more.
          </p>
          <a className="explore" href="#tools">
            Explore tools ↓
          </a>
        </section>

        <section className="workspace" id="tools">
          <aside className="sidebar">
            <div className="side-title">YOUR TOOLBOX</div>

            <div className="side-group">
              <button
                type="button"
                className={`group-toggle ${groupOpen ? "open" : ""}`}
                aria-expanded={groupOpen}
                aria-controls="web-dev-tools"
                onClick={() => setGroupOpen((o) => !o)}
              >
                <span>WEB DEVELOPMENT</span>

                <svg
                  className="chevron"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {groupOpen && (
                <div className="group-list" id="web-dev-tools">
                  {tools.map((tool) => (
                    <button
                      key={tool.id}
                      onClick={() => chooseTool(tool.id)}
                      className={`nav-tool ${active === tool.id ? "active" : ""}`}
                    >
                      <span>{tool.icon}</span>
                      {tool.name}
                      {active === tool.id && <b>›</b>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="side-note">
              All tools run in your browser. Your inputs and images stay on your
              device.
            </div>
          </aside>

          <section className="panel">
            <div className="panel-head">
              <div>
                <div className="category">WEB DEVELOPMENT TOOL</div>
                <h2>{current.name}</h2>
                <p>{current.description}</p>
              </div>
              <div className="panel-icon">{current.icon}</div>
            </div>

            {active === "html-colors" && <HtmlColorsTool onCopy={copy} />}
            {active === "diff" && <DiffTool onCopy={copy} />}
            {active === "hex-rgb" && <HexRgbTool onCopy={copy} />}
            {active === "image-editor" && (
              <ImageEditorTool onNotice={setNotice} />
            )}
            {active === "color-explorer" && <ColorExplorerTool onCopy={copy} />}
            {active === "playground" && <PlaygroundTool onCopy={copy} />}
            {active === "css-fonts" && <CssFontsTool onCopy={copy} />}
            {active === "favicon" && (
              <FaviconTool onCopy={copy} onNotice={setNotice} />
            )}
            {active === "htaccess" && (
              <HtaccessTool onCopy={copy} onNotice={setNotice} />
            )}
            {active === "regex" && <RegexTool onCopy={copy} />}
            {active === "rgb-hex" && <RgbHexTool onCopy={copy} />}
            {active === "sprite" && (
              <SpriteTool onCopy={copy} onNotice={setNotice} />
            )}
            {active === "epoch" && <EpochTool onCopy={copy} />}
            {active === "speed-test" && <SpeedTestTool onCopy={copy} />}
            {active === "permissions" && <PermissionsTool onCopy={copy} />}

            {notice && (
              <div className="notice">
                {notice}
                <button onClick={() => setNotice("")}>×</button>
              </div>
            )}
          </section>
        </section>
      </main>
      <Footer onSelectTool={openTool} />
    </>
  );
}
