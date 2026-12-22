import Layout from "./shared/Layout";
import { xmlEscape } from "./shared/data";
const convert = (input: string) => xmlEscape(input).replace(/&apos;/g, "&#39;");

export default function HtmlEscape() {
  return <Layout convert={convert} />;
}
