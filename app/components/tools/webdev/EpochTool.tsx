"use client";

import { useEffect, useMemo, useState } from "react";

type Props = { onCopy: (value: string) => void };

const pad = (n: number, w = 2) => String(n).padStart(w, "0");

/** Offset (ms) of a time zone from UTC at a given instant. */
function tzOffsetMs(instant: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }).formatToParts(new Date(instant));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return asUtc - Math.floor(instant / 1000) * 1000;
}

/** Wall-clock time in `timeZone` -> UTC milliseconds. */
function zonedToUtc(y: number, mo: number, d: number, h: number, mi: number, s: number, timeZone: string) {
  const d0 = new Date(0);
  d0.setUTCFullYear(y, mo - 1, d); // setUTCFullYear avoids the 0-99 -> 19xx quirk
  d0.setUTCHours(h, mi, s, 0);
  const guess = d0.getTime();
  const first = guess - tzOffsetMs(guess, timeZone);
  const second = guess - tzOffsetMs(first, timeZone);
  return second;
}

/** Detect s / ms / µs / ns from the size of the number. */
function parseTimestamp(input: string): { ms: number; unit: string } | null {
  const v = input.trim();
  if (v === "") return null;
  if (/^-?\d+$/.test(v)) {
    const digits = v.replace("-", "").length;
    const big = BigInt(v);
    let ms: number;
    let unit: string;
    if (digits <= 11) {
      ms = Number(big) * 1000;
      unit = "seconds";
    } else if (digits <= 14) {
      ms = Number(big);
      unit = "milliseconds";
    } else if (digits <= 17) {
      ms = Number(big / BigInt(1000));
      unit = "microseconds";
    } else {
      ms = Number(big / BigInt(1000000));
      unit = "nanoseconds";
    }
    return Number.isFinite(ms) ? { ms, unit } : null;
  }
  if (/^-?\d*\.\d+$/.test(v)) {
    return { ms: Math.round(parseFloat(v) * 1000), unit: "seconds (decimal)" };
  }
  return null;
}

function formatAll(ms: number, timeZone: string) {
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return null;
  const utc = {
    human: `${pad(d.getUTCMonth() + 1)}/${pad(d.getUTCDate())}/${d.getUTCFullYear()} @ ${((d.getUTCHours() + 11) % 12) + 1}:${pad(d.getUTCMinutes())}${d.getUTCHours() < 12 ? "am" : "pm"}`,
    iso: d.toISOString().replace(/\.\d{3}Z$/, "+00:00"),
    rfc: d.toUTCString().replace("GMT", "+0000"),
  };
  let local = "";
  try {
    local = new Intl.DateTimeFormat("en-US", {
      timeZone,
      dateStyle: "full",
      timeStyle: "long",
    }).format(d);
  } catch {
    local = d.toString();
  }
  return { utc, local, iso: d.toISOString() };
}

const SNIPPETS: [string, string][] = [
  ["JavaScript", "Math.floor(Date.now() / 1000)"],
  ["PHP", "time()"],
  ["Python", "import time; int(time.time())"],
  ["Java", "Instant.now().getEpochSecond()"],
  ["C#", "DateTimeOffset.UtcNow.ToUnixTimeSeconds()"],
  ["Go", "time.Now().Unix()"],
  ["Ruby", "Time.now.to_i"],
  ["MySQL", "SELECT UNIX_TIMESTAMP()"],
  ["PostgreSQL", "SELECT EXTRACT(EPOCH FROM now())::int"],
  ["Unix shell", "date +%s"],
];

const DURATIONS: [string, string][] = [
  ["1 hour", "3600 seconds"],
  ["1 day", "86400 seconds"],
  ["1 week", "604800 seconds"],
  ["1 month (30.44 days)", "2629743 seconds"],
  ["1 year (365.24 days)", "31556926 seconds"],
];

export default function EpochTool({ onCopy }: Props) {
  // The clock is read after mount so the server-rendered HTML matches the
  // first client render (no hydration mismatch).
  const [now, setNow] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [timeZone, setTimeZone] = useState("UTC");
  const [zones, setZones] = useState<string[]>(["UTC"]);

  const [tsInput, setTsInput] = useState("");
  const [tsResult, setTsResult] = useState<{ ms: number; unit: string } | null | "bad">(null);

  const [dt, setDt] = useState({
    year: "",
    month: "",
    day: "",
    hour: "",
    minute: "",
    second: "",
  });
  const [dtResult, setDtResult] = useState<number | "bad" | null>(null);

  // Time zone list + default to the visitor's own zone (client only).
  useEffect(() => {
    const sv = (Intl as unknown as { supportedValuesOf?: (k: string) => string[] }).supportedValuesOf;
    const list = sv ? sv("timeZone") : [];
    const local = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const all = Array.from(new Set(["UTC", ...list, local].filter(Boolean)));
    setZones(all);
    if (local) setTimeZone(local);
  }, []);

  // Start the clock and pre-fill the date fields with the current UTC time.
  useEffect(() => {
    const d = new Date();
    setNow(d.getTime());
    setDt({
      year: String(d.getUTCFullYear()),
      month: String(d.getUTCMonth() + 1),
      day: String(d.getUTCDate()),
      hour: String(d.getUTCHours()),
      minute: String(d.getUTCMinutes()),
      second: String(d.getUTCSeconds()),
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [paused]);

  const nowSec = now === null ? null : Math.floor(now / 1000);
  const nowFmt = useMemo(
    () => (nowSec === null ? null : formatAll(nowSec * 1000, timeZone)),
    [nowSec, timeZone],
  );
  const tsFmt = tsResult && tsResult !== "bad" ? formatAll(tsResult.ms, timeZone) : null;

  function convertTimestamp() {
    if (tsInput.trim() === "") {
      setTsResult(null);
      return;
    }
    const parsed = parseTimestamp(tsInput);
    setTsResult(parsed && formatAll(parsed.ms, timeZone) ? parsed : "bad");
  }

  function convertDate() {
    const n = (["year", "month", "day", "hour", "minute", "second"] as const).map((k) => Number(dt[k]));
    const [y, mo, d, h, mi, s] = n;
    const ok =
      n.every((x) => Number.isInteger(x)) &&
      mo >= 1 && mo <= 12 && d >= 1 && d <= 31 && h >= 0 && h <= 23 && mi >= 0 && mi <= 59 && s >= 0 && s <= 59;
    if (!ok) {
      setDtResult("bad");
      return;
    }
    const ms = zonedToUtc(y, mo, d, h, mi, s, timeZone);
    setDtResult(Number.isNaN(ms) ? "bad" : ms);
  }

  function useNowForDate() {
    const d = new Date();
    setDt({
      year: String(d.getUTCFullYear()),
      month: String(d.getUTCMonth() + 1),
      day: String(d.getUTCDate()),
      hour: String(d.getUTCHours()),
      minute: String(d.getUTCMinutes()),
      second: String(d.getUTCSeconds()),
    });
  }

  const dtFields: [keyof typeof dt, string][] = [
    ["year", "Year"],
    ["month", "Month"],
    ["day", "Day"],
    ["hour", "Hour (24 hour)"],
    ["minute", "Minutes"],
    ["second", "Seconds"],
  ];

  return (
    <div className="tool-content">
      <div className="clock-box">
        <small>THE CURRENT EPOCH UNIX TIMESTAMP</small>
        <strong>{nowSec ?? "…"}</strong>
        <span>Seconds since Jan 01 1970 (UTC)</span>
        <div className="button-row">
          <button className="secondary small" onClick={() => nowSec !== null && onCopy(String(nowSec))}>
            Copy
          </button>
          <button className="secondary small" onClick={() => setPaused((p) => !p)}>
            {paused ? "Resume" : "Pause"}
          </button>
        </div>
      </div>

      <label className="field-label">
        TIME ZONE (for conversions)
        <select value={timeZone} onChange={(e) => setTimeZone(e.target.value)}>
          {zones.map((z) => (
            <option key={z} value={z}>
              {z}
            </option>
          ))}
        </select>
      </label>

      <div className="section-line">
        <b>Enter a timestamp</b>
        <span>seconds, milliseconds, microseconds or nanoseconds</span>
      </div>
      <div className="inline-form">
        <input
          value={tsInput}
          onChange={(e) => setTsInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && convertTimestamp()}
          placeholder={nowSec === null ? "" : String(nowSec)}
          spellCheck={false}
          inputMode="numeric"
        />
        <button className="primary" onClick={convertTimestamp}>
          Convert
        </button>
      </div>
      {tsResult === "bad" && <p className="error">Enter a valid whole-number timestamp (negative values are allowed).</p>}
      {tsResult && tsResult !== "bad" && tsFmt && (
        <div className="result-table">
          <div>
            <small>DETECTED UNIT</small>
            <code>{tsResult.unit}</code>
          </div>
          <div>
            <small>UTC</small>
            <code>{tsFmt.utc.rfc}</code>
          </div>
          <div>
            <small>{timeZone.toUpperCase()}</small>
            <code>{tsFmt.local}</code>
          </div>
          <div>
            <small>ISO 8601</small>
            <code>{tsFmt.iso}</code>
          </div>
        </div>
      )}

      <div className="section-line">
        <b>Enter a date &amp; time</b>
        <span>interpreted in the time zone above</span>
      </div>
      <div className="date-grid">
        {dtFields.map(([k, label]) => (
          <label key={k} className="field-label">
            {label.toUpperCase()}
            <input value={dt[k]} inputMode="numeric" onChange={(e) => setDt((p) => ({ ...p, [k]: e.target.value }))} />
          </label>
        ))}
      </div>
      <div className="button-row">
        <button className="primary" onClick={convertDate}>
          Convert
        </button>
        <button className="secondary" onClick={useNowForDate}>
          Use current UTC time
        </button>
      </div>
      {dtResult === "bad" && <p className="error">Check the values: month 1–12, day 1–31, hour 0–23, minutes/seconds 0–59.</p>}
      {typeof dtResult === "number" && (
        <div className="result-table">
          <div>
            <small>EPOCH (SECONDS)</small>
            <code>{Math.floor(dtResult / 1000)}</code>
            <button className="secondary small" onClick={() => onCopy(String(Math.floor(dtResult / 1000)))}>
              Copy
            </button>
          </div>
          <div>
            <small>EPOCH (MILLISECONDS)</small>
            <code>{dtResult}</code>
          </div>
          <div>
            <small>ISO 8601 (UTC)</small>
            <code>{new Date(dtResult).toISOString()}</code>
          </div>
        </div>
      )}

      <div className="section-line">
        <b>The current epoch translates to</b>
        <span>{timeZone}</span>
      </div>
      {nowFmt && (
        <div className="result-table">
          <div>
            <small>UTC</small>
            <code>{nowFmt.utc.human}</code>
          </div>
          <div>
            <small>ISO 8601 / RFC 3339</small>
            <code>{nowFmt.utc.iso}</code>
          </div>
          <div>
            <small>RFC 822 / 1123 / 2822</small>
            <code>{nowFmt.utc.rfc}</code>
          </div>
          <div>
            <small>{timeZone.toUpperCase()}</small>
            <code>{nowFmt.local}</code>
          </div>
        </div>
      )}

      <div className="section-line">
        <b>Seconds in common durations</b>
      </div>
      <div className="result-table">
        {DURATIONS.map(([a, b]) => (
          <div key={a}>
            <small>{a.toUpperCase()}</small>
            <code>{b}</code>
          </div>
        ))}
      </div>

      <div className="section-line">
        <b>How to get the current epoch time</b>
        <span>click to copy</span>
      </div>
      <div className="snippet-grid">
        {SNIPPETS.map(([lang, code]) => (
          <button key={lang} className="snippet" onClick={() => onCopy(code)}>
            <small>{lang}</small>
            <code>{code}</code>
          </button>
        ))}
      </div>

      <p className="hint">
        On January 19, 2038 (03:14:07 UTC) signed 32-bit timestamps overflow — systems must move to 64-bit time.
      </p>
    </div>
  );
}
