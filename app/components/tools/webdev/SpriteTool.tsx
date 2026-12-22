"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Props = { onCopy: (value: string) => void; onNotice: (message: string) => void };

type Item = { id: number; name: string; img: HTMLImageElement };
type Layout = "vertical" | "horizontal" | "grid";
type Placed = { name: string; x: number; y: number; w: number; h: number };

let nextId = 1;

const className = (name: string) =>
  name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "img";

function place(items: Item[], layout: Layout, pad: number): { placed: Placed[]; width: number; height: number } {
  // Make class names unique.
  const seen = new Map<string, number>();
  const named = items.map((it) => {
    const base = className(it.name);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return { it, name: n === 1 ? base : `${base}-${n}` };
  });

  const placed: Placed[] = [];
  let width = 0;
  let height = 0;

  if (layout === "vertical") {
    let y = 0;
    for (const { it, name } of named) {
      const w = it.img.naturalWidth;
      const h = it.img.naturalHeight;
      placed.push({ name, x: 0, y, w, h });
      y += h + pad;
      width = Math.max(width, w);
    }
    height = Math.max(0, y - pad);
  } else if (layout === "horizontal") {
    let x = 0;
    for (const { it, name } of named) {
      const w = it.img.naturalWidth;
      const h = it.img.naturalHeight;
      placed.push({ name, x, y: 0, w, h });
      x += w + pad;
      height = Math.max(height, h);
    }
    width = Math.max(0, x - pad);
  } else {
    const cols = Math.max(1, Math.ceil(Math.sqrt(named.length)));
    const cellW = Math.max(...named.map(({ it }) => it.img.naturalWidth));
    const cellH = Math.max(...named.map(({ it }) => it.img.naturalHeight));
    named.forEach(({ it, name }, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      placed.push({
        name,
        x: col * (cellW + pad),
        y: row * (cellH + pad),
        w: it.img.naturalWidth,
        h: it.img.naturalHeight,
      });
    });
    const rows = Math.ceil(named.length / cols);
    width = cols * cellW + (cols - 1) * pad;
    height = rows * cellH + (rows - 1) * pad;
  }
  return { placed, width, height };
}

export default function SpriteTool({ onCopy, onNotice }: Props) {
  const [items, setItems] = useState<Item[]>([]);
  const [layout, setLayout] = useState<Layout>("vertical");
  const [padding, setPadding] = useState(4);
  const [prefix, setPrefix] = useState("sprite");
  const [fileName, setFileName] = useState("sprite.png");
  const fileRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const layoutInfo = useMemo(() => (items.length ? place(items, layout, padding) : null), [items, layout, padding]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !layoutInfo) return;
    canvas.width = Math.max(1, layoutInfo.width);
    canvas.height = Math.max(1, layoutInfo.height);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    layoutInfo.placed.forEach((p, i) => ctx.drawImage(items[i].img, p.x, p.y));
  }, [layoutInfo, items]);

  useEffect(draw, [draw]);

  const css = useMemo(() => {
    if (!layoutInfo) return "";
    const p = prefix.trim().replace(/[^a-zA-Z0-9_-]/g, "") || "sprite";
    const file = fileName.trim() || "sprite.png";
    const base = `.${p} {\n  display: inline-block;\n  background-image: url("${file}");\n  background-repeat: no-repeat;\n}\n`;
    const each = layoutInfo.placed
      .map((pl) => `.${p}-${pl.name} {\n  width: ${pl.w}px;\n  height: ${pl.h}px;\n  background-position: ${pl.x ? `-${pl.x}px` : "0"} ${pl.y ? `-${pl.y}px` : "0"};\n}`)
      .join("\n");
    return `${base}\n${each}\n`;
  }, [layoutInfo, prefix, fileName]);

  function addFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (list.length < files.length) onNotice("Some files were skipped because they are not images.");
    list.forEach((file) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        setItems((cur) => [...cur, { id: nextId++, name: file.name, img }]);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        onNotice(`Could not read ${file.name}.`);
      };
      img.src = url;
    });
  }

  function move(i: number, dir: -1 | 1) {
    setItems((cur) => {
      const j = i + dir;
      if (j < 0 || j >= cur.length) return cur;
      const next = cur.slice();
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  function downloadPng() {
    const canvas = canvasRef.current;
    if (!canvas || !layoutInfo) return;
    canvas.toBlob((blob) => {
      if (!blob) {
        onNotice("Could not export the sprite.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName.trim() || "sprite.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      onNotice("Sprite downloaded.");
    }, "image/png");
  }

  const tooBig = layoutInfo && (layoutInfo.width > 8192 || layoutInfo.height > 8192);

  return (
    <div className="tool-content">
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          addFiles(e.target.files);
          e.target.value = "";
        }}
      />
      <div className="upload-box">
        <div className="upload-symbol">▤</div>
        <b>Add the images for your sprite</b>
        <span>Select several PNG, GIF, WEBP or SVG files (icons work best)</span>
        <button className="primary" onClick={() => fileRef.current?.click()}>
          Choose images
        </button>
      </div>

      {items.length > 0 && (
        <>
          <div className="file-list">
            {items.map((it, i) => (
              <div className="file-row" key={it.id}>
                <span>
                  {i + 1}. {it.name} <small>{it.img.naturalWidth}×{it.img.naturalHeight}</small>
                </span>
                <span className="file-actions">
                  <button className="secondary small" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">↑</button>
                  <button className="secondary small" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move down">↓</button>
                  <button className="secondary small" onClick={() => setItems((c) => c.filter((x) => x.id !== it.id))} aria-label="Remove">×</button>
                </span>
              </div>
            ))}
          </div>

          <div className="three-inputs">
            <label className="field-label">
              LAYOUT
              <select value={layout} onChange={(e) => setLayout(e.target.value as Layout)}>
                <option value="vertical">Vertical</option>
                <option value="horizontal">Horizontal</option>
                <option value="grid">Grid</option>
              </select>
            </label>
            <label className="field-label">
              PADDING (px)
              <input type="number" min={0} max={64} value={padding} onChange={(e) => setPadding(Math.max(0, Math.min(64, +e.target.value || 0)))} />
            </label>
            <label className="field-label">
              CSS CLASS PREFIX
              <input value={prefix} onChange={(e) => setPrefix(e.target.value)} spellCheck={false} />
            </label>
          </div>
          <label className="field-label">
            SPRITE FILE NAME (used in the CSS)
            <input value={fileName} onChange={(e) => setFileName(e.target.value)} spellCheck={false} />
          </label>

          {tooBig && <p className="error">This sprite is larger than 8192px on one side; some browsers may refuse to display it.</p>}

          <div className="section-line">
            <b>Sprite preview</b>
            <span>
              {layoutInfo?.width}×{layoutInfo?.height}px
            </span>
          </div>
          <div className="image-stage sprite-stage">
            <canvas ref={canvasRef} aria-label="Sprite preview" />
          </div>

          <div className="section-line">
            <b>CSS</b>
          </div>
          <pre className="code-block">{css}</pre>

          <div className="button-row">
            <button className="primary" onClick={downloadPng}>
              Download sprite PNG
            </button>
            <button className="secondary" onClick={() => onCopy(css)}>
              Copy CSS
            </button>
            <button className="secondary" onClick={() => setItems([])}>
              Clear all
            </button>
          </div>
        </>
      )}
    </div>
  );
}
