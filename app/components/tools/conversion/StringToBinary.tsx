import Layout from "./shared/Layout";
import { toBytes } from "./shared/text";
const convert = (input: string) => toBytes(input).map((n) => n.toString(2).padStart(8, "0")).join(" ");

export default function StringToBinary() {
  return <Layout convert={convert} />;
}
