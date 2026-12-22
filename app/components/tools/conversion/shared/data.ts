export function csvParse(source: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], cell = "", quoted = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (ch === '"' && quoted && source[i + 1] === '"') {
      cell += '"';
      i++;
    } else if (ch === '"') quoted = !quoted;
    else if (ch === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((ch === "\n" || ch === "\r") && !quoted) {
      if (ch === "\r" && source[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((v) => v.length) || row.length > 1) rows.push(row);
  return rows;
}
export function csvString(rows: unknown[][], delimiter = ",") {
  return rows.map((row) => row.map((v) => {
    const s = String(v ?? "");
    return s.includes('"') || s.includes(delimiter) || /[\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }).join(delimiter)).join("\n");
}
export function xmlEscape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
export function xmlName(key: string) {
  const name = key.replace(/[^a-zA-Z0-9_-]/g, "_") || "item";
  return /^[A-Za-z_]/.test(name) ? name : `_${name}`;
}
export function cellText(v: unknown) {
  if (v === null || v === undefined) return "";
  return typeof v === "object" ? JSON.stringify(v) : String(v);
}
export function htmlTable(rows: string[][]) {
  return `<table>\n${rows.map((r, i) => `  <tr>${r.map((v) => `\n    <${i === 0 ? "th" : "td"}>${xmlEscape(v)}</${i === 0 ? "th" : "td"}>`).join("")}\n  </tr>`).join("\n")}\n</table>`;
}
export function xmlToRows(xml: string) {
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  if (doc.querySelector("parsererror")) throw new Error("The XML is not valid.");
  const nodes = Array.from(doc.documentElement.children);
  if (!nodes.length) throw new Error("XML must contain repeated child elements to create rows.");
  const names = nodes.map((n) => n.tagName);
  const flat = !nodes.some((n) => n.children.length) && new Set(names).size === names.length;
  const rows: Record<string, string>[] = flat
    ? [Object.fromEntries(nodes.map((n) => [n.tagName, n.textContent || ""]))]
    : nodes.map((n) => Object.fromEntries(
        n.children.length
          ? Array.from(n.children).map((c) => [c.tagName, c.textContent || ""])
          : [[n.tagName, n.textContent || ""]],
      ));
  const headers = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  if (!headers.length) throw new Error("No data found in this XML.");
  return { headers, rows, table: [headers, ...rows.map((r) => headers.map((h) => r[h] || ""))] };
}
