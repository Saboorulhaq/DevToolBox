"use client";

import { useState, type ReactNode } from "react";

type Props = {
  convert: (input: string) => string;
  kind?: "data" | "number" | "text";
  controls?: ReactNode;
  fileConvert?: (ext: string, text: string) => string;
  footer?: (input: string) => ReactNode;
};

const hints = {
  data: "Paste CSV, JSON or XML data below. Conversion runs locally in your browser.",
  number: "Enter a value and convert it instantly. No data is uploaded.",
  text: "Enter text below. Your content stays in this browser.",
};

export default function Layout({ convert, kind = "text", controls, fileConvert, footer }: Props) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const [copied, setCopied] = useState(false);

  function run(task: () => string = () => convert(input)) {
    try {
      setError("");
      setOutput(task());
    } catch (e) {
      setOutput("");
      setError(e instanceof Error ? e.message : "Could not convert this input.");
    }
  }
  async function readFile(file?: File) {
    if (!file || !fileConvert) return;
    setFileName(file.name);
    const text = await file.text();
    setInput(text);
    run(() => fileConvert(file.name.split(".").pop()?.toLowerCase() || "", text));
  }
  async function copyResult() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(output);
      ok = true;
    } catch {
      const box = document.createElement("textarea");
      box.value = output;
      box.style.position = "fixed";
      box.style.opacity = "0";
      document.body.appendChild(box);
      box.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(box);
    }
    setCopied(ok);
    if (ok) setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="tool-content conversion-tool">
      <p className="hint">{hints[kind]}</p>
      {fileConvert && (
        <label className="field-label">
          CHOOSE A CSV, JSON OR XML FILE
          <input type="file" accept=".csv,.json,.xml,text/csv,application/json,text/xml" onChange={(e) => readFile(e.target.files?.[0])} />
        </label>
      )}
      {fileName && <p className="hint">Loaded: {fileName}</p>}
      {controls}
      <label className="field-label">
        INPUT
        <textarea
          className="conversion-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
              e.preventDefault();
              run();
            }
          }}
          placeholder={kind === "data" ? "Paste your data here..." : "Enter a value or text..."}
          spellCheck={false}
        />
      </label>
      <div className="button-row">
        <button className="primary" onClick={() => run()}>Convert</button>
        <button className="secondary" onClick={() => { setInput(""); setOutput(""); setError(""); setFileName(""); }}>Clear</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {output && (
        <div className="conversion-output-wrap">
          <div className="section-line">
            <b>RESULT</b>
            <button className="secondary small" onClick={copyResult}>{copied ? "Copied!" : "Copy result"}</button>
          </div>
          <pre className="code-block conversion-output">{output}</pre>
        </div>
      )}
      {footer?.(input)}
    </div>
  );
}
