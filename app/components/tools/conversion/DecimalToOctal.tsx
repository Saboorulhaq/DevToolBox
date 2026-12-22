import Layout from "./shared/Layout";
import { convertBase } from "./shared/number";
const convert = (input: string) => convertBase(input, 10, 8);

export default function DecimalToOctal() {
  return <Layout convert={convert} kind="number" />;
}
