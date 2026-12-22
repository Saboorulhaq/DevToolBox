import Layout from "./shared/Layout";

function convert(input: string) {
  const v = input.trim().replace(/_/g, "");
  const n = Number(v);
  if (!v || !Number.isFinite(n) || n < 0) throw new Error("Enter a non-negative number of bytes.");
  return ["Bytes", "KB", "MB", "GB", "TB"].map((u, i) => `${u}: ${(n / 1024 ** i).toLocaleString(undefined, { maximumFractionDigits: 6 })}`).join("\n");
}

export default function DataSize() {
  return <Layout convert={convert} kind="number" />;
}
