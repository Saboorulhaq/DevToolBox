import Layout from "./shared/Layout";
import { csvParse, xmlEscape, xmlName } from "./shared/data";
function convert(input: string) {
  const rows = csvParse(input);
  if (!rows.length) return "<rows/>";
  const headers = rows[0].map((h, i) => xmlName(h.trim() || `column${i + 1}`));
  return `<rows>\n${rows.slice(1).map((r) => `  <row>\n${headers.map((h, i) => `    <${h}>${xmlEscape(r[i] || "")}</${h}>`).join("\n")}\n  </row>`).join("\n")}\n</rows>`;
}

export default function CsvToXml() {
  return <Layout convert={convert} kind="data" />;
}
