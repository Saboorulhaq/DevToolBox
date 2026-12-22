import Layout from "./shared/Layout";
import { decodeEntities } from "./shared/text";
function convert(input: string) {
  return decodeEntities(
    input
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
      .replace(/<[^>]*>/g, "")
      .replace(/&nbsp;/gi, " "),
  ).trim();
}

export default function StripHtmlTags() {
  return <Layout convert={convert} />;
}
