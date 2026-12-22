import Layout from "./shared/Layout";
import { convertBase } from "./shared/number";
const convert = (input: string) => convertBase(input, 10, 16);

export default function DecimalToHex() {
  return <Layout convert={convert} kind="number" />;
}
