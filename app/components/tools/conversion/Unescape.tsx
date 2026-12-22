import Layout from "./shared/Layout";
import { decodeEntities } from "./shared/text";
const convert = (input: string) => decodeEntities(input);

export default function Unescape() {
  return <Layout convert={convert} />;
}
