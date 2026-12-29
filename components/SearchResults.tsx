"use client";

import { useEffect, useRef, useState } from "react";
import { loadIndex, searchRecords, type SearchHit, type SearchRecord } from "./searchClient";

export default function SearchResults() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [records, setRecords] = useState<SearchRecord[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    function read() { setQuery(new URLSearchParams(window.location.search).get("q") ?? ""); }
    read();
    setReady(true);
    window.addEventListener("popstate", read);
    loadIndex().then(setRecords).catch(() => setFailed(true));
    return () => window.removeEventListener("popstate", read);
  }, []);

  function change(value: string) {
    setQuery(value);
    const q = value.trim();
    window.history.replaceState(null, "", q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  }

  const trimmed = query.trim();
  const hits: SearchHit[] = records && trimmed ? searchRecords(records, trimmed, 100) : [];
  const downloads = hits.filter((hit) => hit.k === "Free download");
  const rest = hits.filter((hit) => hit.k !== "Free download");

  function row(hit: SearchHit) {
    return (
      <li key={hit.u}>
        <a className="search-hit" href={hit.u}>
          <span className="search-hit-title">{hit.t}</span>
          <span className="search-hit-meta">{hit.k}{hit.c && hit.c !== hit.k && hit.k !== "Department" ? ` · ${hit.c}` : ""}{hit.n.length && hit.k !== "Page" ? ` · ${hit.n.slice(0, 4).join(", ")}` : ""}</span>
        </a>
      </li>
    );
  }

  return (
    <>
      <form className="filters search-page-form" role="search" action="/search" method="get" onSubmit={(event) => event.preventDefault()}>
        <label className="search-label">
          <span className="visually-hidden">Search by name</span>
          <input
            ref={inputRef}
            className="search"
            type="search"
            name="q"
            placeholder="Search by name: Switcharoo, Dante QuickStart, X32…"
            autoComplete="off"
            value={query}
            onChange={(event) => change(event.target.value)}
          />
        </label>
      </form>
      <p className="result-line" aria-live="polite">
        {!ready || !trimmed ? "Type a name, gear or brand to search every use case and download."
          : failed ? "Search is unavailable right now. Browse the directory instead."
          : !records ? "Loading…"
          : `${hits.length} result${hits.length === 1 ? "" : "s"} for “${trimmed}”`}
      </p>
      {failed && <p className="empty"><a href="/#directory">Go to the directory</a></p>}
      {records && trimmed && hits.length === 0 && (
        <p className="empty">Nothing matches that name. Try a shorter word, or <a href={`/?q=${encodeURIComponent(trimmed)}#directory`}>search the full directory text</a>.</p>
      )}
      {downloads.length > 0 && <ul className="search-hits">{downloads.map(row)}</ul>}
      {rest.length > 0 && <ul className="search-hits">{rest.map(row)}</ul>}
    </>
  );
}
