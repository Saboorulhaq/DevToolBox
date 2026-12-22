import Layout from "./shared/Layout";
import { xmlEscape } from "./shared/data";
const convert = (input: string) => xmlEscape(input);

export default function XmlEscape() {
  return <Layout convert={convert} />;
}
