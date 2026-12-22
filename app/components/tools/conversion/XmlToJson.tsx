import Layout from "./shared/Layout";
import { xmlToRows } from "./shared/data";
function convert(input: string) {
  return JSON.stringify(xmlToRows(input).rows, null, 2);
}

export default function XmlToJson() {
  return <Layout convert={convert} kind="data" />;
}
