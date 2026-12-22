import Layout from "./shared/Layout";
import { cellText, htmlTable } from "./shared/data";
function convert(input: string) {
  const data = JSON.parse(input);
  const rows = Array.isArray(data) ? data : [data];
  if (!rows.length || typeof rows[0] !== "object" || rows[0] === null)
    throw new Error("Enter a JSON object or an array of objects.");
  const headers = Array.from(new Set(rows.flatMap((r: Record<string, unknown>) => Object.keys(r))));
  return htmlTable([headers, ...rows.map((r: Record<string, unknown>) => headers.map((h) => cellText(r[h])))]);
}

export default function JsonToHtml() {
  return <Layout convert={convert} kind="data" />;
}
