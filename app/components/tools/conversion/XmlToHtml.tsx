import Layout from "./shared/Layout";
import { htmlTable, xmlToRows } from "./shared/data";
function convert(input: string) {
  return htmlTable(xmlToRows(input).table);
}

export default function XmlToHtml() {
  return <Layout convert={convert} kind="data" />;
}
