"use client";

import { useEffect, useRef, useState } from "react";

type Props = { onCopy: (value: string) => void; onNotice: (message: string) => void };

const PNG_SIZES = [16, 32, 48, 57, 72, 96, 120, 144, 152, 180, 192, 512] as const;
const ICO_SIZES = [16, 32, 48] as const;

type Icon = { name: string; size: number; url: string };

function canvasToBlob(canvas: HTMLCanvasElement) {
  return new Promise<Blob | null>((res) => canvas.toBlob(res, "image/png"));
}

/** Draw the image into a size×size square. `fit` keeps the whole image; otherwise it crops to fill. */
function drawSquare(img: HTMLImageElement, size: number, fit: boolean, bg: string | null) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.imageSmoothingQuality = "high";
  if (bg) {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
  }
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const scale = fit ? Math.min(size / w, size / h) : Math.max(size / w, size / h);
  const dw = w * scale;
  const dh = h * scale;
  ctx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
  return c;
}

/** Build a .ico file that embeds PNG images (supported by all modern browsers). */
async function buildIco(pngs: { size: number; data: Uint8Array }[]) {
  const headerSize = 6 + 16 * pngs.length;
  const total = headerSize + pngs.reduce((s, p) => s + p.data.length, 0);
  const buf = new ArrayBuffer(total);
  const view = new DataView(buf);
  const bytes = new Uint8Array(buf);
  view.setUint16(0, 0, true); // reserved
  view.setUint16(2, 1, true); // type: icon
  view.setUint16(4, pngs.length, true);
  let offset = headerSize;
  pngs.forEach((p, i) => {
    const e = 6 + i * 16;
    view.setUint8(e, p.size >= 256 ? 0 : p.size);
    view.setUint8(e + 1, p.size >= 256 ? 0 : p.size);
    view.setUint8(e + 2, 0);
    view.setUint8(e + 3, 0);
    view.setUint16(e + 4, 1, true); // planes
    view.setUint16(e + 6, 32, true); // bpp
    view.setUint32(e + 8, p.data.length, true);
    view.setUint32(e + 12, offset, true);
    bytes.set(p.data, offset);
    offset += p.data.length;
  });
  return new Blob([buf], { type: "image/x-icon" });
}

function download(url: string, name: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export default function FaviconTool({ onCopy, onNotice }: Props) {
  const [icons, setIcons] = useState<Icon[]>([]);
  const [icoUrl, setIcoUrl] = useState("");
  const [fit, setFit] = useState(true);
  const [bg, setBg] = useState("#ffffff");
  const [useBg, setUseBg] = useState(false);
  const [source, setSource] = useState<HTMLImageElement | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Regenerate whenever the source image or options change.
  useEffect(() => {
    if (!source) return;
    let cancelled = false;
    const made: string[] = [];

    (async () => {
      const list: Icon[] = [];
      for (const size of PNG_SIZES) {
        // iOS-style icons look wrong with transparency, so give them a background.
        const wantsBg = useBg || size === 180 || size === 57 || size === 72 || size === 120 || size === 144 || size === 152;
        const c = drawSquare(source, size, fit, wantsBg ? bg : null);
        const blob = await canvasToBlob(c);
        if (!blob) continue;
        const url = URL.createObjectURL(blob);
        made.push(url);
        list.push({ name: `icon-${size}x${size}.png`, size, url });
      }
      const pngs: { size: number; data: Uint8Array }[] = [];
      for (const size of ICO_SIZES) {
        const blob = await canvasToBlob(drawSquare(source, size, fit, useBg ? bg : null));
        if (blob) pngs.push({ size, data: new Uint8Array(await blob.arrayBuffer()) });
      }
      const ico = await buildIco(pngs);
      const icoObjUrl = URL.createObjectURL(ico);
      made.push(icoObjUrl);
      if (!cancelled) {
        setIcons(list);
        setIcoUrl(icoObjUrl);
      }
    })();

    return () => {
      cancelled = true;
      made.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [source, fit, bg, useBg]);

  function load(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      onNotice("Please choose an image file.");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      setSource(img);
      onNotice(
        img.naturalWidth < 512 || img.naturalHeight < 512
          ? "Image loaded. For the sharpest result use an image of at least 512×512."
          : "Image loaded.",
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      onNotice("Could not read that image file (SVG files need explicit width/height).");
    };
    img.src = url;
  }

  const snippet = `<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="32x32" href="/icon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/icon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/icon-180x180.png">
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192x192.png">
<link rel="icon" type="image/png" sizes="512x512" href="/icon-512x512.png">`;

  return (
    <div className="tool-content">
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          load(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <div className="upload-box">
        <div className="upload-symbol">★</div>
        <b>{source ? "Replace image" : "Upload an image for your icon"}</b>
        <span>A square PNG, JPG, WEBP or SVG of 512×512 or larger works best</span>
        <button className="primary" onClick={() => fileRef.current?.click()}>
          Choose image
        </button>
      </div>

      {source && (
        <>
          <div className="chip-row">
            <label className="check-inline">
              <input type="checkbox" checked={fit} onChange={(e) => setFit(e.target.checked)} />
              Fit whole image (uncheck to crop to fill)
            </label>
            <label className="check-inline">
              <input type="checkbox" checked={useBg} onChange={(e) => setUseBg(e.target.checked)} />
              Background on all icons
            </label>
            <label className="check-inline">
              <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="color-input" />
              Background color
            </label>
          </div>

          <div className="button-row">
            <button className="primary" disabled={!icoUrl} onClick={() => download(icoUrl, "favicon.ico")}>
              Download favicon.ico
            </button>
          </div>

          <div className="icon-grid">
            {icons.map((ic) => (
              <div className="icon-card" key={ic.size}>
                <div className="icon-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ic.url} alt={`${ic.size}px icon`} width={Math.min(ic.size, 96)} height={Math.min(ic.size, 96)} />
                </div>
                <b>
                  {ic.size}×{ic.size}
                </b>
                <button className="secondary small" onClick={() => download(ic.url, ic.name)}>
                  Download PNG
                </button>
              </div>
            ))}
          </div>

          <div className="section-line">
            <b>HTML for your &lt;head&gt;</b>
            <span>upload the files to your site root</span>
          </div>
          <pre className="code-block">{snippet}</pre>
          <div className="button-row">
            <button className="secondary" onClick={() => onCopy(snippet)}>
              Copy HTML
            </button>
          </div>
        </>
      )}
    </div>
  );
}
