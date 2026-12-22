import Layout from "./shared/Layout";
import { csvString, xmlToRows } from "./shared/data";
function convert(input: string) {
  return csvString(xmlToRows(input).table, "\t");
}

export default function XmlToTsv() {
  return <Layout convert={convert} kind="data" />;
}
