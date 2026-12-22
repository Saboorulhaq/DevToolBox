"use client";

import { useState } from "react";

type Props = { onCopy: (value: string) => void };

type Who = "owner" | "group" | "other";
type Bit = "r" | "w" | "x";

const BIT_VALUE: Record<Bit, number> = { r: 4, w: 2, x: 1 };
const WHO: Who[] = ["owner", "group", "other"];
const BITS: Bit[] = ["r", "w", "x"];
const LABEL: Record<Bit, string> = { r: "Read", w: "Write", x: "Execute" };

type State = Record<Who, Record<Bit, boolean>> & { setuid: boolean; setgid: boolean; sticky: boolean };

function fromOctal(oct: string): State | null {
  if (!/^[0-7]{3,4}$/.test(oct)) return null;
  const p = oct.padStart(4, "0");
  const special = Number(p[0]);
  const digit = (d: string) => {
    const n = Number(d);
    return { r: !!(n & 4), w: !!(n & 2), x: !!(n & 1) };
  };
  return {
    owner: digit(p[1]),
    group: digit(p[2]),
    other: digit(p[3]),
    setuid: !!(special & 4),
    setgid: !!(special & 2),
    sticky: !!(special & 1),
  };
}

function toOctalParts(s: State) {
  const d = (w: Who) => BITS.reduce((sum, b) => sum + (s[w][b] ? BIT_VALUE[b] : 0), 0);
  const special = (s.setuid ? 4 : 0) + (s.setgid ? 2 : 0) + (s.sticky ? 1 : 0);
  return { special, o: d("owner"), g: d("group"), t: d("other") };
}

function toSymbolic(s: State) {
  const triplet = (w: Who) => {
    const x = s[w].x;
    let xc = x ? "x" : "-";
    if (w === "owner" && s.setuid) xc = x ? "s" : "S";
    if (w === "group" && s.setgid) xc = x ? "s" : "S";
    if (w === "other" && s.sticky) xc = x ? "t" : "T";
    return (s[w].r ? "r" : "-") + (s[w].w ? "w" : "-") + xc;
  };
  return WHO.map(triplet).join("");
}

export default function PermissionsTool({ onCopy }: Props) {
  const [state, setState] = useState<State>(() => fromOctal("755")!);
  const [octalInput, setOctalInput] = useState("755");
  const [path, setPath] = useState("file.txt");
  const [recursive, setRecursive] = useState(false);

  const { special, o, g, t } = toOctalParts(state);
  const octal = special ? `${special}${o}${g}${t}` : `${o}${g}${t}`;
  const symbolic = toSymbolic(state);
  const command = `chmod ${recursive ? "-R " : ""}${octal} ${path.trim() || "file"}`;

  function update(next: State) {
    setState(next);
    const p = toOctalParts(next);
    setOctalInput(p.special ? `${p.special}${p.o}${p.g}${p.t}` : `${p.o}${p.g}${p.t}`);
  }

  function toggle(w: Who, b: Bit) {
    update({ ...state, [w]: { ...state[w], [b]: !state[w][b] } });
  }

  function onOctal(v: string) {
    setOctalInput(v);
    const parsed = fromOctal(v.trim());
    if (parsed) setState(parsed);
  }

  const octalValid = fromOctal(octalInput.trim()) !== null;

  return (
    <div className="tool-content">
      <div className="perm-table">
        <div className="perm-head" />
        {BITS.map((b) => (
          <div className="perm-head" key={b}>
            {LABEL[b]} <small>({BIT_VALUE[b]})</small>
          </div>
        ))}
        {WHO.map((w) => (
          <div className="perm-row" key={w}>
            <div className="perm-who">{w[0].toUpperCase() + w.slice(1)}</div>
            {BITS.map((b) => (
              <label className="perm-cell" key={b}>
                <input type="checkbox" checked={state[w][b]} onChange={() => toggle(w, b)} aria-label={`${w} ${LABEL[b]}`} />
              </label>
            ))}
          </div>
        ))}
      </div>

      <div className="chip-row">
        {([
          ["setuid", "Set UID"],
          ["setgid", "Set GID"],
          ["sticky", "Sticky bit"],
        ] as const).map(([k, label]) => (
          <label key={k} className="check-inline">
            <input type="checkbox" checked={state[k]} onChange={() => update({ ...state, [k]: !state[k] })} />
            {label}
          </label>
        ))}
      </div>

      <div className="two-fields">
        <label className="field-label">
          OCTAL (e.g. 755 or 4755)
          <input value={octalInput} onChange={(e) => onOctal(e.target.value)} spellCheck={false} maxLength={4} />
        </label>
        <label className="field-label">
          FILE OR FOLDER
          <input value={path} onChange={(e) => setPath(e.target.value)} spellCheck={false} />
        </label>
      </div>
      {!octalValid && <p className="error">Octal must be 3 or 4 digits, each 0–7.</p>}

      <div className="value-grid">
        <div>
          <small>OCTAL</small>
          <strong>{octal}</strong>
        </div>
        <div>
          <small>SYMBOLIC</small>
          <strong>{symbolic}</strong>
        </div>
      </div>

      <label className="check-inline">
        <input type="checkbox" checked={recursive} onChange={(e) => setRecursive(e.target.checked)} />
        Recursive (-R)
      </label>

      <div className="code-box">
        <code>{command}</code>
      </div>

      <div className="button-row">
        <button className="primary" onClick={() => onCopy(command)}>
          Copy command
        </button>
        <button className="secondary" onClick={() => onCopy(octal)}>
          Copy octal
        </button>
        <button className="secondary" onClick={() => onCopy(symbolic)}>
          Copy symbolic
        </button>
      </div>

      <div className="button-row">
        {["644", "755", "600", "700", "777", "400"].map((p) => (
          <button key={p} className="chip" onClick={() => onOctal(p)}>
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
