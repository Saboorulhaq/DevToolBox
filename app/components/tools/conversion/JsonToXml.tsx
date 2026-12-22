import Layout from "./shared/Layout";
import { xmlEscape, xmlName } from "./shared/data";
function toXml(v: unknown, key: string): string {
  const tag = xmlName(key);
  if (Array.isArray(v))
    return v.map((x) => toXml(Array.isArray(x) ? { item: x } : x, key)).filter(Boolean).join("\n");
  if (v !== null && typeof v === "object")
    return `<${tag}>\n${Object.entries(v).map(([k, x]) => toXml(x, k)).filter(Boolean).join("\n")}\n</${tag}>`;
  return `<${tag}>${xmlEscape(String(v ?? ""))}</${tag}>`;
}
function convert(input: string) {
  const value = JSON.parse(input);
  return toXml(Array.isArray(value) ? { item: value } : value, "root");
}

export default function JsonToXml() {
  return <Layout convert={convert} kind="data" />;
}
