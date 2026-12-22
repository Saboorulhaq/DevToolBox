import Layout from "./shared/Layout";
import { csvParse } from "./shared/data";
function convert(input: string) {
  const [headers, ...rows] = csvParse(input);
  return JSON.stringify(rows.map((r) => Object.fromEntries(headers.map((h, i) => [h, r[i] ?? ""]))), null, 2);
}

export default function CsvToJson() {
  return <Layout convert={convert} kind="data" />;
}
