import Layout from "./shared/Layout";
import { convertBase } from "./shared/number";
const convert = (input: string) => convertBase(input, 8, 10);

export default function OctalToDecimal() {
  return <Layout convert={convert} kind="number" />;
}
