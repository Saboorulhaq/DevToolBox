"use client";

import { useMemo, useState } from "react";

type Props = { onCopy: (value: string) => void };

const initialA = "The quick brown fox\njumps over the lazy dog.\nVersion 1";
const initialB = "The quick brown fox\njumped over the lazy dog.\nVersion 2";

export default function DiffTool({ onCopy }: Props) {
  const [left, setLeft] = useState(initialA);
  const [right, setRight] = useState(initialB);

  const diff = useMemo(() => {
    const a = left === "" ? [] : left.split("\n");
    const b = right === "" ? [] : right.split("\n");
    const rows: {
      kind: "same" | "removed" | "added";
      text: string;
      key: string;
    }[] = [];

    // Longest-common-subsequence table so inserted/deleted lines don't make
    // every following line look changed.
    const n = a.length;
    const m = b.length;
    const lcs: number[][] = Array.from({ length: n + 1 }, () =>
      new Array<number>(m + 1).fill(0),
    );
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        lcs[i][j] =
          a[i] === b[j]
            ? lcs[i + 1][j + 1] + 1
            : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
      }
    }

    let i = 0;
    let j = 0;
    let k = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) {
        rows.push({ kind: "same", text: a[i], key: `k${k++}` });
        i++;
        j++;
      } else if (lcs[i + 1][j] >= lcs[i][j + 1]) {
        rows.push({ kind: "removed", text: a[i], key: `k${k++}` });
        i++;
      } else {
        rows.push({ kind: "added", text: b[j], key: `k${k++}` });
        j++;
      }
    }
    while (i < n) rows.push({ kind: "removed", text: a[i++], key: `k${k++}` });
    while (j < m) rows.push({ kind: "added", text: b[j++], key: `k${k++}` });

    return rows;
  }, [left, right]);

  const identical = left === right;

  return (
    <div className="tool-content">
      <div className="two-fields">
        <label>
          ORIGINAL TEXT
          <textarea
            value={left}
            onChange={(e) => setLeft(e.target.value)}
            spellCheck={false}
          />
        </label>
        <label>
          CHANGED TEXT
          <textarea
            value={right}
            onChange={(e) => setRight(e.target.value)}
            spellCheck={false}
          />
        </label>
      </div>

      <div className="button-row">
        <button
          className="secondary"
          onClick={() => {
            setLeft("");
            setRight("");
          }}
        >
          Clear both
        </button>
        <button className="primary" onClick={() => onCopy(right)}>
          Copy changed text
        </button>
      </div>

      <div className="section-line diff-title">
        <b>Comparison</b>
        <span>
          <i className="removed-key" /> Removed <i className="added-key" /> Added
        </span>
      </div>

      <div className="diff-output">
        {identical && (
          <div className="diff-row same">
            <span> </span>
            <code>{left === "" ? "Nothing to compare yet." : "The texts are identical."}</code>
          </div>
        )}
        {!identical && diff.map((row) => (
          <div className={`diff-row ${row.kind}`} key={row.key}>
            <span>
              {row.kind === "removed" ? "−" : row.kind === "added" ? "+" : " "}
            </span>
            <code>{row.text || " "}</code>
          </div>
        ))}
      </div>

      <p className="hint">
        Line-by-line comparison. Lines present only in the original are shown
        as removed; lines present only in the changed text are shown as added.
      </p>
    </div>
  );
}
