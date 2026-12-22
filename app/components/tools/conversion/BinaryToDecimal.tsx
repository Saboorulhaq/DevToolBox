import Layout from "./shared/Layout";
import { convertBase } from "./shared/number";
const convert = (input: string) => convertBase(input, 2, 10);

export default function BinaryToDecimal() {
  return <Layout convert={convert} kind="number" />;
}
