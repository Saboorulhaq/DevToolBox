import Layout from "./shared/Layout";
import { convertBase } from "./shared/number";
const convert = (input: string) => convertBase(input, 8, 2);

export default function OctalToBinary() {
  return <Layout convert={convert} kind="number" />;
}
