import Layout from "./shared/Layout";
import { convertBase } from "./shared/number";
const convert = (input: string) => convertBase(input, 16, 2);

export default function HexToBinary() {
  return <Layout convert={convert} kind="number" />;
}
