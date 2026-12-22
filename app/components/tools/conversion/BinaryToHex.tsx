import Layout from "./shared/Layout";
import { convertBase } from "./shared/number";
const convert = (input: string) => convertBase(input, 2, 16);

export default function BinaryToHex() {
  return <Layout convert={convert} kind="number" />;
}
