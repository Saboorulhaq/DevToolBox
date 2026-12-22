import Layout from "./shared/Layout";
import { convertBase } from "./shared/number";
const convert = (input: string) => convertBase(input, 10, 2);

export default function DecimalToBinary() {
  return <Layout convert={convert} kind="number" />;
}
