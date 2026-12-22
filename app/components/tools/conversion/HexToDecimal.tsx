import Layout from "./shared/Layout";
import { convertBase } from "./shared/number";
const convert = (input: string) => convertBase(input, 16, 10);

export default function HexToDecimal() {
  return <Layout convert={convert} kind="number" />;
}
