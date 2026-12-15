"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { usePathname } from "next/navigation";
import { loadIndex, searchRecords, type SearchHit, type SearchRecord } from "./searchClient";

const SUGGESTIONS = 8;

export default function SiteSearch() {
  const id = useId();
  const path = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [records, setRecords] = useState<SearchRecord[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const hits: SearchHit[] = records && query.trim() ? searchRecords(records, query, SUGGESTIONS) : [];
  const listOpen = open && query.trim().length > 0;

  function ensureIndex() {
    if (records) return;
    loadIndex().then(setRecords).catch(() => setFailed(true));
  }

  useEffect(() => { setOpen(false); setActive(-1); }, [path]);

  useEffect(() => {
    function onPointer(event: PointerEvent) {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: globalThis.KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (active < 0) return;
    document.getElementById(`${id}-opt-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, id]);

  function go(url: string) {
    setOpen(false);
    window.location.assign(url);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      if (hits.length) setActive((value) => (value + 1) % hits.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      if (hits.length) setActive((value) => (value <= 0 ? hits.length - 1 : value - 1));
    } else if (event.key === "Enter") {
      if (listOpen && active >= 0 && hits[active]) {
        event.preventDefault();
        go(hits[active].u);
      }
    } else if (event.key === "Escape") {
      if (listOpen) {
        event.preventDefault();
        setOpen(false);
        setActive(-1);
      } else if (query) {
        setQuery("");
      }
    }
  }

  const allHref = `/search?q=${encodeURIComponent(query.trim())}`;

  return (
    <div className="site-search" ref={boxRef} role="search">
      <form action="/search" method="get" role="search" onSubmit={() => setOpen(false)}>
        <label className="visually-hidden" htmlFor={`${id}-input`}>Search by name</label>
        <input
          ref={inputRef}
          id={`${id}-input`}
          className="site-search-input"
          type="search"
          name="q"
          placeholder="Search by name…"
          autoComplete="off"
          enterKeyHint="search"
          role="combobox"
          aria-expanded={listOpen}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={listOpen && active >= 0 ? `${id}-opt-${active}` : undefined}
          value={query}
          onFocus={() => { ensureIndex(); if (query.trim()) setOpen(true); }}
          onChange={(event) => { ensureIndex(); setQuery(event.target.value); setOpen(true); setActive(-1); }}
          onKeyDown={onKeyDown}
        />
        <button type="submit" className="site-search-go" aria-label="Search">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5" />
          </svg>
        </button>
      </form>
      <div className="site-search-pop" hidden={!listOpen}>
        <ul id={`${id}-list`} role="listbox" aria-label="Search suggestions" className="site-search-list">
          {hits.map((hit, index) => (
            <li
              key={hit.u}
              id={`${id}-opt-${index}`}
              role="option"
              aria-selected={index === active}
              className={index === active ? "is-active" : undefined}
              onMouseEnter={() => setActive(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => go(hit.u)}
            >
              <span className="site-search-title">{hit.t}</span>
              <span className="site-search-meta">{hit.k}{hit.c && hit.c !== hit.k && hit.k !== "Department" ? ` · ${hit.c}` : ""}</span>
            </li>
          ))}
        </ul>
        {records && hits.length === 0 && !failed && <p className="site-search-note">No names match “{query.trim()}”.</p>}
        {failed && <p className="site-search-note">Suggestions unavailable. Press Enter to search.</p>}
        {!records && !failed && <p className="site-search-note">Loading…</p>}
        <a className="site-search-all" href={allHref}>See all results for “{query.trim()}”</a>
      </div>
      <p className="visually-hidden" aria-live="polite">{listOpen && records ? `${hits.length} suggestion${hits.length === 1 ? "" : "s"}` : ""}</p>
    </div>
  );
}
