import Layout from "./shared/Layout";
import { csvString, xmlToRows } from "./shared/data";
function convert(input: string) {
  return csvString(xmlToRows(input).table);
}

export default function XmlToCsv() {
  return <Layout convert={convert} kind="data" />;
}
