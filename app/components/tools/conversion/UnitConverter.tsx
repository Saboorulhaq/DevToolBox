import { useState } from "react";
import Layout from "./shared/Layout";

const units: Record<string, number> = { mm: 0.001, cm: 0.01, m: 1, km: 1000, inch: 0.0254, ft: 0.3048, yd: 0.9144, mile: 1609.344 };

export default function UnitConverter() {
  const [from, setFrom] = useState("m");
  const [to, setTo] = useState("ft");

  function convert(input: string) {
    const v = input.trim().replace(/_/g, "");
    if (!v) throw new Error("Enter a value to convert.");
    const n = Number(v);
    if (!Number.isFinite(n)) throw new Error("Enter a valid number.");
    return `${n} ${from} = ${((n * units[from]) / units[to]).toLocaleString(undefined, { maximumFractionDigits: 8 })} ${to}`;
  }
  const select = (label: string, value: string, set: (v: string) => void) => (
    <label className="field-label">
      {label}
      <select value={value} onChange={(e) => set(e.target.value)}>
        {Object.keys(units).map((u) => <option key={u} value={u}>{u}</option>)}
      </select>
    </label>
  );
  return (
    <Layout
      kind="number"
      convert={convert}
      controls={<div className="conversion-unit-row">{select("FROM UNIT", from, setFrom)}{select("TO UNIT", to, setTo)}</div>}
    />
  );
}
