import Layout from "./shared/Layout";
import { convertBase } from "./shared/number";
const convert = (input: string) => convertBase(input, 8, 16);

export default function OctalToHex() {
  return <Layout convert={convert} kind="number" />;
}
