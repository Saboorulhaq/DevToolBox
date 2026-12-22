const digits: Record<number, [string, string]> = { 2: ["01", "0b"], 8: ["0-7", "0o"], 10: ["0-9", ""], 16: ["0-9a-fA-F", "0x"] };

export function convertBase(raw: string, from: number, to: number) {
  const v = raw.trim().replace(/_/g, "");
  if (!v) throw new Error("Enter a value to convert.");
  const [set, prefix] = digits[from];
  if (!new RegExp(`^[+-]?[${set}]+$`).test(v)) throw new Error(`Enter a valid base-${from} integer.`);
  const value = BigInt(prefix + v.replace(/^[+-]/, ""));
  const result = value.toString(to).toUpperCase();
  return `${v.startsWith("-") && value !== BigInt(0) ? "-" : ""}${result}`;
}
