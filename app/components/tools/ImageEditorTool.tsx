"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = { onNotice: (message: string) => void };

export default function ImageEditorTool({ onNotice }: Props) {
  const [hasImage, setHasImage] = useState(false);
  const [fileName, setFileName] = useState("image");
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [rotation, setRotation] = useState(0);

  const fileRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Draw the image (rotated + filtered) at full resolution. The same canvas is
  // the live preview (scaled down by CSS) and the source of the download, so
  // what you see is exactly what you get - and it works in browsers without
  // CanvasRenderingContext2D.filter (Safari).
  const render = useCallback(() => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas) return;

    const angle = ((rotation % 360) + 360) % 360;
    const swap = angle === 90 || angle === 270;
    canvas.width = swap ? img.naturalHeight : img.naturalWidth;
    canvas.height = swap ? img.naturalWidth : img.naturalHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((angle * Math.PI) / 180);
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    ctx.restore();

    const b = brightness / 100;
    const c = contrast / 100;
    if (b === 1 && c === 1) return;

    // Manual pixel pass (matches CSS brightness()/contrast() semantics).
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const px = data.data;
    for (let i = 0; i < px.length; i += 4) {
      for (let k = 0; k < 3; k++) {
        const v = px[i + k] * b;
        px[i + k] = (v - 127.5) * c + 127.5; // Uint8ClampedArray clamps
      }
    }
    ctx.putImageData(data, 0, 0);
  }, [brightness, contrast, rotation]);

  useEffect(() => {
    if (hasImage) render();
  }, [hasImage, render]);

  function loadImage(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      onNotice("Please choose an image file.");
      return;
    }

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      imgRef.current = img;
      setFileName(file.name.replace(/\.[^.]+$/, "") || "image");
      setBrightness(100);
      setContrast(100);
      setRotation(0);
      setHasImage(true);
      onNotice("Image loaded.");
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      onNotice("Could not read that image file.");
    };
    img.src = url;
  }

  function downloadEdited() {
    const canvas = canvasRef.current;
    if (!canvas || !hasImage) return;

    canvas.toBlob((blob) => {
      if (!blob) {
        onNotice("Could not export the image.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = `${fileName}-edited.png`;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      onNotice("Edited image downloaded.");
    }, "image/png");
  }

  return (
    <div className="tool-content">
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          loadImage(e.target.files?.[0]);
          e.target.value = ""; // allow re-selecting the same file
        }}
      />

      <div className="upload-box">
        <div className="upload-symbol">▧</div>
        <b>{hasImage ? "Replace image" : "Upload an image to edit"}</b>
        <span>PNG, JPG, WEBP and other browser-supported image formats</span>
        <button className="primary" onClick={() => fileRef.current?.click()}>
          Choose image
        </button>
      </div>

      <div className="image-stage" hidden={!hasImage}>
        <canvas ref={canvasRef} aria-label="Image preview" />
      </div>

      {hasImage && (
        <>
          <div className="range-grid">
            <label>
              <span>
                Brightness <b>{brightness}%</b>
              </span>
              <input
                type="range"
                min="20"
                max="200"
                value={brightness}
                onChange={(e) => setBrightness(+e.target.value)}
              />
            </label>
            <label>
              <span>
                Contrast <b>{contrast}%</b>
              </span>
              <input
                type="range"
                min="20"
                max="200"
                value={contrast}
                onChange={(e) => setContrast(+e.target.value)}
              />
            </label>
          </div>

          <div className="button-row">
            <button
              className="secondary"
              onClick={() => setRotation((r) => (r + 90) % 360)}
            >
              Rotate 90°
            </button>
            <button
              className="secondary"
              onClick={() => {
                setBrightness(100);
                setContrast(100);
                setRotation(0);
              }}
            >
              Reset
            </button>
            <button className="primary" onClick={downloadEdited}>
              Download edited image
            </button>
          </div>
        </>
      )}
    </div>
  );
}
