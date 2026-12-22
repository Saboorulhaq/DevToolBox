import Layout from "./shared/Layout";

function convert(input: string) {
  const parts = input.trim().split(/\s+/);
  if (parts.some((x) => !/^[01]{1,8}$/.test(x))) throw new Error("Enter binary bytes separated by spaces.");
  return new TextDecoder().decode(new Uint8Array(parts.map((x) => parseInt(x, 2))));
}

export default function BinaryToString() {
  return <Layout convert={convert} />;
}
