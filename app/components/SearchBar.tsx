"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { tools, toolPath } from "../lib/tools";
import { conversionTools, conversionPath } from "../lib/conversion-tools";
import { LogoMark } from "./Logo";

export default function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Every word typed must appear in the tool's name or description.
  const results = useMemo(() => {
    const all = [
      ...tools.map((tool) => ({ id: tool.id, name: tool.name, description: tool.description, href: toolPath(tool) })),
      ...conversionTools.map((tool) => ({ id: `conversion-${tool.slug}`, name: tool.name, description: `Free ${tool.group} conversion tool`, href: conversionPath(tool.slug) })),
    ];
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return terms.length === 0 ? all : all.filter((tool) => {
      const text = `${tool.name} ${tool.description}`.toLowerCase();
      return terms.every((term) => text.includes(term));
    });
  }, [query]);

  const active = Math.min(highlight, Math.max(results.length - 1, 0));

  // Close when clicking outside.
  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  // Press "/" anywhere to focus the search.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      const tag = el?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || el?.isContentEditable)
        return;
      e.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function select(href: string) {
    setOpen(false);
    setQuery("");
    setHighlight(0);
    inputRef.current?.blur();
    router.push(href);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      if (results.length === 0) return;
      const step = e.key === "ArrowDown" ? 1 : -1;
      setHighlight((active + step + results.length) % results.length);
    } else if (e.key === "Enter") {
      if (open && results[active]) {
        e.preventDefault();
        select(results[active].href);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
    }
  }

  return (
    <div className="search" ref={wrapRef}>
      <svg
        className="search-icon"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>

      <input
        ref={inputRef}
        className="search-input"
        type="text"
        role="combobox"
        aria-label="Search tools"
        aria-expanded={open}
        aria-controls="tool-search-list"
        aria-autocomplete="list"
        aria-activedescendant={
          open && results[active]
            ? `tool-search-${results[active].id}`
            : undefined
        }
        placeholder="Search tools…"
        autoComplete="off"
        spellCheck={false}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setHighlight(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
      />
      <kbd aria-hidden="true">/</kbd>

      {open && (
        <ul className="search-results" id="tool-search-list" role="listbox">
          {results.length === 0 ? (
            <li className="search-empty">No tools found</li>
          ) : (
            results.map((tool, i) => (
              <li
                key={tool.id}
                id={`tool-search-${tool.id}`}
                role="option"
                aria-selected={i === active}
                className="search-option"
                onMouseEnter={() => setHighlight(i)}
                onClick={() => select(tool.href)}
              >
                <span className="search-option-icon"><LogoMark size={18} /></span>
                <div>
                  <strong>{tool.name}</strong>
                  <small>{tool.description}</small>
                </div>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
