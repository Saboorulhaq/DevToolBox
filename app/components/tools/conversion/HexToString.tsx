import Layout from "./shared/Layout";

function convert(input: string) {
  const clean = input.replace(/0x/gi, "").replace(/[\s,:-]/g, "");
  if (!/^(?:[0-9a-f]{2})+$/i.test(clean)) throw new Error("Enter an even number of hexadecimal digits.");
  return new TextDecoder().decode(new Uint8Array(clean.match(/.{2}/g)!.map((x) => parseInt(x, 16))));
}

export default function HexToString() {
  return <Layout convert={convert} />;
}
