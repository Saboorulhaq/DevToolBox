import Layout from "./shared/Layout";
import { decodeEntities } from "./shared/text";
function convert(input: string) {
  return decodeEntities(
    input
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, (_, t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"))
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<[^>]*>/g, ""),
  ).trim();
}

export default function StripXmlTags() {
  return <Layout convert={convert} />;
}
