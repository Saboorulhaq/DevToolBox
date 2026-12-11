export const palette = [
  ["Black", "#000000"],
  ["White", "#FFFFFF"],
  ["Red", "#FF0000"],
  ["Green", "#008000"],
  ["Blue", "#0000FF"],
  ["Yellow", "#FFFF00"],
  ["Orange", "#FFA500"],
  ["Purple", "#800080"],
  ["Pink", "#FFC0CB"],
  ["Tomato", "#FF6347"],
  ["Teal", "#008080"],
  ["Navy", "#000080"],
  ["Coral", "#FF7F50"],
  ["Gold", "#FFD700"],
  ["Indigo", "#4B0082"],
  ["Sky Blue", "#87CEEB"],
  ["Lime", "#00FF00"],
  ["Crimson", "#DC143C"],
  ["Slate Gray", "#708090"],
  ["Rebecca Purple", "#663399"],
] as const;

export function hexToRgb(hex: string) {
  const clean = hex.trim().replace(/^#/, "");
  if (!/^(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(clean)) return null;

  const full =
    clean.length === 3
      ? clean.split("").map((x) => x + x).join("")
      : clean;

  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

export function rgbToHex(r: number, g: number, b: number) {
  return (
    "#" +
    [r, g, b]
      .map((v) =>
        Math.max(0, Math.min(255, Math.round(v)))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
      .toUpperCase()
  );
}

export function rgbToHsl(r: number, g: number, b: number) {
  const rr = r / 255;
  const gg = g / 255;
  const bb = b / 255;
  const max = Math.max(rr, gg, bb);
  const min = Math.min(rr, gg, bb);
  const d = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case rr:
        h = ((gg - bb) / d + (gg < bb ? 6 : 0)) / 6;
        break;
      case gg:
        h = ((bb - rr) / d + 2) / 6;
        break;
      default:
        h = ((rr - gg) / d + 4) / 6;
    }
  }

  return `hsl(${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%)`;
}
