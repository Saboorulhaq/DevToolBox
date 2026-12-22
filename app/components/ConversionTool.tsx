"use client";

import { useMemo, useState } from "react";

type Props = { slug: string };

function csvParse(source: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], cell = "", quoted = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (ch === '"' && quoted && source[i + 1] === '"') { cell += '"'; i++; }
    else if (ch === '"') quoted = !quoted;
    else if (ch === "," && !quoted) { row.push(cell); cell = ""; }
    else if ((ch === "\n" || ch === "\r") && !quoted) {
      if (ch === "\r" && source[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((v) => v.length) || row.length > 1) rows.push(row);
  return rows;
}
function csvString(rows: unknown[][], delimiter = ",") {
  return rows.map((row) => row.map((v) => {
    const s = String(v ?? "");
    return s.includes('"') || s.includes(delimiter) || /[\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }).join(delimiter)).join("\n");
}
function xmlToRows(xml: string): { headers: string[]; rows: Record<string, string>[] } {
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  if (doc.querySelector("parsererror")) throw new Error("The XML is not valid.");
  const root = doc.documentElement;
  const nodes = Array.from(root.children);
  if (!nodes.length) throw new Error("XML must contain repeated child elements to create rows.");
  // A flat file such as <config><name>x</name><port>80</port></config> is ONE record.
  const names = nodes.map((node) => node.tagName);
  const flatRecord = !nodes.some((node) => node.children.length) && new Set(names).size === names.length;
  const rows = flatRecord
    ? [Object.fromEntries(nodes.map((node) => [node.tagName, node.textContent || ""]))]
    : nodes.map((node) => Object.fromEntries(node.children.length
        ? Array.from(node.children).map((child) => [child.tagName, child.textContent || ""])
        : [[node.tagName, node.textContent || ""]]));
  const headers = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  if (!headers.length) throw new Error("No data found in this XML.");
  return { headers, rows };
}
function xmlEscape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
// Turn any text into a valid XML element name.
function xmlName(key: string) {
  const name = key.replace(/[^a-zA-Z0-9_-]/g, "_") || "item";
  return /^[A-Za-z_]/.test(name) ? name : `_${name}`;
}
// Text shown in a table / CSV cell for any JSON value.
function cellText(v: unknown) {
  if (v === null || v === undefined) return "";
  return typeof v === "object" ? JSON.stringify(v) : String(v);
}
// Decode &amp; &lt; &#39; ... without touching tags or whitespace.
function decodeEntities(s: string) {
  const box = document.createElement("textarea");
  box.innerHTML = s;
  return box.value;
}
function rowsToXml(rows: string[][], root = "rows", item = "row") {
  if (!rows.length) return `<${root}/>`;
  const headers = rows[0].map((h, i) => xmlName(h.trim() || `column${i + 1}`));
  return `<${root}>\n${rows.slice(1).map((r) => `  <${item}>\n${headers.map((h, i) => `    <${h}>${xmlEscape(r[i] || "")}</${h}>`).join("\n")}\n  </${item}>`).join("\n")}\n</${root}>`;
}
function htmlTable(rows: string[][]) {
  return `<table>\n${rows.map((r, i) => `  <tr>${r.map((v) => `\n    <${i === 0 ? "th" : "td"}>${xmlEscape(v)}</${i === 0 ? "th" : "td"}>`).join("")}\n  </tr>`).join("\n")}\n</table>`;
}
function convertData(slug: string, input: string): string {
  if (slug === "csv-to-html-converter") return htmlTable(csvParse(input));
  if (slug === "csv-to-json-converter") {
    const [headers, ...rows] = csvParse(input);
    return JSON.stringify(rows.map((r) => Object.fromEntries(headers.map((h, i) => [h, r[i] ?? ""]))), null, 2);
  }
  if (slug === "csv-to-tsv-converter") return csvString(csvParse(input), "\t");
  if (slug === "csv-to-xml-converter") return rowsToXml(csvParse(input));
  if (slug === "json-to-csv-converter" || slug === "json-to-tsv-converter") {
    const data = JSON.parse(input);
    if (!Array.isArray(data) || data.some((r) => typeof r !== "object" || r === null || Array.isArray(r))) throw new Error("Enter a JSON array of objects.");
    const headers = Array.from(new Set(data.flatMap((r: Record<string, unknown>) => Object.keys(r))));
    return csvString([headers, ...data.map((r: Record<string, unknown>) => headers.map((h) => cellText(r[h])))], slug.includes("tsv") ? "\t" : ",");
  }
  if (slug === "json-to-html-converter") {
    const data = JSON.parse(input);
    const rows = Array.isArray(data) ? data : [data];
    if (!rows.length || typeof rows[0] !== "object" || rows[0] === null) throw new Error("Enter a JSON object or an array of objects.");
    const headers = Array.from(new Set(rows.flatMap((r: Record<string, unknown>) => Object.keys(r))));
    return htmlTable([headers, ...rows.map((r: Record<string, unknown>) => headers.map((h) => cellText(r[h])))]);
  }
  if (slug === "json-to-xml-converter") {
    const value = JSON.parse(input);
    const toXml = (v: unknown, key: string): string => {
      const tag = xmlName(key);
      // an array repeats its key: {"tags":["x","y"]} -> <tags>x</tags><tags>y</tags>
      if (Array.isArray(v)) return v.map((x) => toXml(Array.isArray(x) ? { item: x } : x, key)).filter(Boolean).join("\n");
      if (v !== null && typeof v === "object") return `<${tag}>\n${Object.entries(v).map(([k, x]) => toXml(x, k)).filter(Boolean).join("\n")}\n</${tag}>`;
      return `<${tag}>${xmlEscape(String(v ?? ""))}</${tag}>`;
    };
    // a top-level array is wrapped so the result is ONE XML document
    return toXml(Array.isArray(value) ? { item: value } : value, "root");
  }
  if (slug.startsWith("xml-to-")) {
    const { headers, rows } = xmlToRows(input);
    const table = [headers, ...rows.map((r) => headers.map((h) => r[h] || ""))];
    if (slug === "xml-to-json-converter") return JSON.stringify(rows, null, 2);
    if (slug === "xml-to-html-converter") return htmlTable(table);
    if (slug === "xml-to-tsv-converter") return csvString(table, "\t");
    return csvString(table);
  }
  throw new Error("This data conversion is not supported.");
}
function convertNumber(slug: string, raw: string, unitFrom = "m", unitTo = "ft"): string {
  const v = raw.trim().replace(/_/g, "");
  if (!v) throw new Error("Enter a value to convert.");
  const map: Record<string, [number, number]> = {
    "binary-to-decimal-converter": [2, 10], "binary-to-hex-converter": [2, 16], "binary-to-octal-converter": [2, 8],
    "decimal-to-binary-converter": [10, 2], "decimal-to-hex-converter": [10, 16], "decimal-to-octal-converter": [10, 8],
    "hex-to-binary-converter": [16, 2], "hex-to-decimal-converter": [16, 10], "hex-to-octal-converter": [16, 8],
    "octal-to-binary-converter": [8, 2], "octal-to-decimal-converter": [8, 10], "octal-to-hex-converter": [8, 16],
  };
  if (slug === "unit-converter") {
    const n = Number(v);
    if (!Number.isFinite(n)) throw new Error("Enter a valid number.");
    const units: Record<string, number> = { mm: .001, cm: .01, m: 1, km: 1000, inch: .0254, ft: .3048, yd: .9144, mile: 1609.344 };
    if (!(unitFrom in units) || !(unitTo in units)) throw new Error("Choose supported length units.");
    return `${n} ${unitFrom} = ${(n * units[unitFrom] / units[unitTo]).toLocaleString(undefined, { maximumFractionDigits: 8 })} ${unitTo}`;
  }
  if (slug === "data-size-converter") {
    const n = Number(v);
    if (!Number.isFinite(n) || n < 0) throw new Error("Enter a non-negative number of bytes.");
    return ["Bytes", "KB", "MB", "GB", "TB"].map((u, i) => `${u}: ${(n / 1024 ** i).toLocaleString(undefined, { maximumFractionDigits: 6 })}`).join("\n");
  }
  const [from, to] = map[slug] || [2, 10];
  if (!new RegExp(`^[+-]?[${from === 2 ? "01" : from === 8 ? "0-7" : from === 10 ? "0-9" : "0-9a-fA-F"}]+$`).test(v)) throw new Error(`Enter a valid base-${from} integer.`);
  const negative = v.startsWith("-");
  const clean = v.replace(/^[+-]/, "");
  const value = BigInt(`${from === 16 ? "0x" : from === 8 ? "0o" : from === 2 ? "0b" : ""}${clean}`);
  const result = value.toString(to).toUpperCase();
  return `${negative && value !== BigInt(0) ? "-" : ""}${result}`;
}
function convertString(slug: string, input: string): string {
  if (slug === "string-to-binary-converter") return Array.from(new TextEncoder().encode(input)).map((n) => n.toString(2).padStart(8, "0")).join(" ");
  if (slug === "string-to-hex-converter") return Array.from(new TextEncoder().encode(input)).map((n) => n.toString(16).padStart(2, "0")).join(" ");
  if (slug === "binary-to-string-converter") {
    const parts = input.trim().split(/\s+/);
    if (!parts.length || parts.some((x) => !/^[01]{1,8}$/.test(x))) throw new Error("Enter binary bytes separated by spaces.");
    return new TextDecoder().decode(new Uint8Array(parts.map((x) => parseInt(x, 2))));
  }
  if (slug === "hex-to-string-converter") {
    const clean = input.replace(/0x/gi, "").replace(/[\s,:-]/g, "");
    if (!/^(?:[0-9a-f]{2})+$/i.test(clean)) throw new Error("Enter an even number of hexadecimal digits.");
    return new TextDecoder().decode(new Uint8Array(clean.match(/.{2}/g)!.map((x) => parseInt(x, 16))));
  }
  if (slug.includes("unescape")) return decodeEntities(input);
  if (slug.includes("escape")) {
    const xml = slug.startsWith("xml-");
    return input.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, xml ? "&apos;" : "&#39;");
  }
  if (slug === "strip-and-remove-xml-tags") {
    return decodeEntities(input
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, (_, text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"))
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<[^>]*>/g, "")).trim();
  }
  if (slug === "strip-and-remove-html-tags") {
    return decodeEntities(input.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "").replace(/<[^>]*>/g, "").replace(/&nbsp;/gi, " ")).trim();
  }
  if (slug === "word-counter") {
    const words = input.trim() ? input.trim().split(/\s+/).length : 0;
    return `Words: ${words}\nCharacters: ${input.length}\nCharacters (without spaces): ${input.replace(/\s/g, "").length}\nLines: ${input ? input.split(/\r\n|\r|\n/).length : 0}`;
  }
  return input;
}

export default function ConversionTool({ slug }: Props) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const [copied, setCopied] = useState(false);
  const [unitFrom, setUnitFrom] = useState("m");
  const [unitTo, setUnitTo] = useState("ft");
  const isData = slug === "convert-files" || slug.startsWith("csv-to-") || slug.startsWith("json-to-") || slug.startsWith("xml-to-");
  const isNumber = slug.includes("converter") && !isData && !slug.includes("string");
  const hint = useMemo(() => isData ? "Paste CSV, JSON or XML data below. Conversion runs locally in your browser." : isNumber ? "Enter a value and convert it instantly. No data is uploaded." : "Enter text below. Your content stays in this browser.", [isData, isNumber]);

  function run(value = input) {
    try {
      setError("");
      const result = slug === "convert-files"
        ? convertData(value.trim().startsWith("<") ? "xml-to-json-converter" : /^[\[{]/.test(value.trim()) ? "json-to-csv-converter" : "csv-to-json-converter", value)
        : isData ? convertData(slug, value)
        : isNumber ? convertNumber(slug, value, unitFrom, unitTo)
        : convertString(slug, value);
      setOutput(result);
    } catch (e) {
      setOutput("");
      setError(e instanceof Error ? e.message : "Could not convert this input.");
    }
  }
  async function copyResult() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(output);
      ok = true;
    } catch {
      // clipboard API unavailable (e.g. plain http): fall back to a hidden textarea
      const box = document.createElement("textarea");
      box.value = output;
      box.style.position = "fixed";
      box.style.opacity = "0";
      document.body.appendChild(box);
      box.select();
      try { ok = document.execCommand("copy"); } catch { ok = false; }
      document.body.removeChild(box);
    }
    setCopied(ok);
    if (ok) setTimeout(() => setCopied(false), 1500);
  }
  async function readFile(file?: File) {
    if (!file) return;
    setFileName(file.name);
    const text = await file.text();
    setInput(text);
    const ext = file.name.split(".").pop()?.toLowerCase();
    const targetSlug = ext === "json" ? "json-to-csv-converter" : ext === "xml" ? "xml-to-json-converter" : "csv-to-json-converter";
    try { setOutput(convertData(targetSlug, text)); setError(""); }
    catch (e) { setOutput(""); setError(e instanceof Error ? e.message : "Could not read this file."); }
  }
  return (
    <div className="tool-content conversion-tool">
      <p className="hint">{hint}</p>
      {slug === "convert-files" && <label className="field-label">CHOOSE A CSV, JSON OR XML FILE<input type="file" accept=".csv,.json,.xml,text/csv,application/json,text/xml" onChange={(e) => readFile(e.target.files?.[0])} /></label>}
      {fileName && <p className="hint">Loaded: {fileName}</p>}
      {slug === "unit-converter" && <div className="conversion-unit-row">
        <label className="field-label">FROM UNIT<select value={unitFrom} onChange={(e) => setUnitFrom(e.target.value)}>{["mm", "cm", "m", "km", "inch", "ft", "yd", "mile"].map((unit) => <option key={unit} value={unit}>{unit}</option>)}</select></label>
        <label className="field-label">TO UNIT<select value={unitTo} onChange={(e) => setUnitTo(e.target.value)}>{["mm", "cm", "m", "km", "inch", "ft", "yd", "mile"].map((unit) => <option key={unit} value={unit}>{unit}</option>)}</select></label>
      </div>}
      <label className="field-label">INPUT
        <textarea className="conversion-input" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); run(); } }} placeholder={isData ? "Paste your data here..." : "Enter a value or text..."} spellCheck={false} />
      </label>
      <div className="button-row">
        <button className="primary" onClick={() => run()}>Convert</button>
        <button className="secondary" onClick={() => { setInput(""); setOutput(""); setError(""); setFileName(""); }}>Clear</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {output && <div className="conversion-output-wrap">
        <div className="section-line"><b>RESULT</b><button className="secondary small" onClick={copyResult}>{copied ? "Copied!" : "Copy result"}</button></div>
        <pre className="code-block conversion-output">{output}</pre>
      </div>}
      {slug === "word-counter" && <p className="hint">Live count: {input.trim() ? input.trim().split(/\s+/).length : 0} words · {input.length} characters</p>}
    </div>
  );
}
