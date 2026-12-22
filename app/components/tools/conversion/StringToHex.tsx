import Layout from "./shared/Layout";
import { toBytes } from "./shared/text";
const convert = (input: string) => toBytes(input).map((n) => n.toString(16).padStart(2, "0")).join(" ");

export default function StringToHex() {
  return <Layout convert={convert} />;
}
