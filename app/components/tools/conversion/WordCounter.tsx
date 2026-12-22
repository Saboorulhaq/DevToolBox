import Layout from "./shared/Layout";

const count = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

function convert(input: string) {
  return `Words: ${count(input)}\nCharacters: ${input.length}\nCharacters (without spaces): ${input.replace(/\s/g, "").length}\nLines: ${input ? input.split(/\r\n|\r|\n/).length : 0}`;
}

export default function WordCounter() {
  return <Layout convert={convert} footer={(s) => <p className="hint">Live count: {count(s)} words · {s.length} characters</p>} />;
}
