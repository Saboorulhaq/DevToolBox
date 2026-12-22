import Layout from "./shared/Layout";
import { cellText, csvString } from "./shared/data";
function convert(input: string) {
  const data = JSON.parse(input);
  if (!Array.isArray(data) || data.some((r) => typeof r !== "object" || r === null || Array.isArray(r)))
    throw new Error("Enter a JSON array of objects.");
  const headers = Array.from(new Set(data.flatMap((r: Record<string, unknown>) => Object.keys(r))));
  return csvString([headers, ...data.map((r: Record<string, unknown>) => headers.map((h) => cellText(r[h])))], "\t");
}

export default function JsonToTsv() {
  return <Layout convert={convert} kind="data" />;
}
