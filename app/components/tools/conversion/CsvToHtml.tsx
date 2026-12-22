import Layout from "./shared/Layout";
import { csvParse, htmlTable } from "./shared/data";
function convert(input: string) {
  return htmlTable(csvParse(input));
}

export default function CsvToHtml() {
  return <Layout convert={convert} kind="data" />;
}
