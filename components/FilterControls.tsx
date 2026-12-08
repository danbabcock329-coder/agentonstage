"use client";

import Icon from "./Icons";
import { protocolGel, protocolIcon } from "@/lib/visual";

type Counted = { id: string; count: number };

export default function FilterControls({
  q, category, protocol, level, categories, protocols, moreProtocols, levels, onChange,
}: {
  q: string;
  category: string;
  protocol: string;
  level: string;
  categories?: { name: string; count: number }[];
  protocols: Counted[];
  moreProtocols: Counted[];
  levels: { name: string; count: number }[];
  onChange: (partial: { q?: string; category?: string; protocol?: string; level?: string }) => void;
}) {
  function toggle(key: "category" | "protocol" | "level", value: string, current: string) {
    onChange({ [key]: current === value ? "" : value });
  }
  return (
    <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
      <label className="search-label">
        <span className="visually-hidden">Search use cases</span>
        <input
          className="search"
          type="search"
          placeholder="X32, QLab, OSC, grandMA…"
          value={q}
          autoComplete="off"
          onChange={(event) => onChange({ q: event.target.value })}
        />
      </label>
      {categories && categories.length > 0 && (
        <div className="filter-row" role="group" aria-label="Category">
          <p className="filter-label">Category</p>
          <button type="button" className="chip" aria-pressed={category === ""} onClick={() => onChange({ category: "" })}>All</button>
          {categories.map((item) => (
            <button type="button" className="chip" key={item.name} aria-pressed={category === item.name} onClick={() => toggle("category", item.name, category)}>
              {item.name}<span className="count">{item.count}</span>
            </button>
          ))}
        </div>
      )}
      {protocols.length > 0 && (
        <div className="filter-row" role="group" aria-label="Protocol">
          <p className="filter-label">Protocol</p>
          <button type="button" className="chip" aria-pressed={protocol === ""} onClick={() => onChange({ protocol: "" })}>All</button>
          {protocols.map((item) => (
            <button type="button" className="chip" key={item.id} aria-pressed={protocol.toLowerCase() === item.id.toLowerCase()} onClick={() => toggle("protocol", item.id, protocol)}>
              <Icon name={protocolIcon(item.id)} size={14} /> {item.id}<span className="count">{item.count}</span>
            </button>
          ))}
        </div>
      )}
      {moreProtocols.length > 0 && (
        <details className="more-protocols">
          <summary>More protocols</summary>
          <div className="filter-row" role="group" aria-label="More protocols">
            {moreProtocols.map((item) => (
              <button type="button" className="chip" key={item.id} aria-pressed={protocol.toLowerCase() === item.id.toLowerCase()} onClick={() => toggle("protocol", item.id, protocol)}>
                {item.id}<span className="count">{item.count}</span>
              </button>
            ))}
          </div>
        </details>
      )}
      {levels.length > 0 && (
        <div className="filter-row" role="group" aria-label="Difficulty">
          <p className="filter-label">Difficulty</p>
          <button type="button" className="chip" aria-pressed={level === ""} onClick={() => onChange({ level: "" })}>All</button>
          {levels.map((item) => (
            <button type="button" className="chip" key={item.name} aria-pressed={level === item.name} onClick={() => toggle("level", item.name, level)}>
              {item.name}<span className="count">{item.count}</span>
            </button>
          ))}
        </div>
      )}
    </form>
  );
}

export function ProtocolSpotlight({
  items, active, onPick,
}: {
  items: Counted[];
  active: string;
  onPick: (id: string) => void;
}) {
  return (
    <section className="rail" aria-labelledby="protocol-browse">
      <div className="section-head">
        <h2 id="protocol-browse">Browse by protocol</h2>
        <p>Taken from the protocol named in each entry&apos;s tool list.</p>
      </div>
      <div className="proto-grid">
        {items.map((item) => {
          const on = active.toLowerCase() === item.id.toLowerCase();
          return (
            <a
              key={item.id}
              className={on ? "proto-card is-active" : "proto-card"}
              data-gel={protocolGel(item.id)}
              href={`/?protocol=${encodeURIComponent(item.id)}#directory`}
              aria-current={on ? "true" : undefined}
              onClick={(event) => {
                event.preventDefault();
                onPick(item.id);
              }}
            >
              <span className="ico-wrap"><Icon name={protocolIcon(item.id)} /></span>
              <strong>{item.id}</strong>
              <span className="count">{item.count} use {item.count === 1 ? "case" : "cases"}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
