"use client";

import { useEffect, useRef, type ReactNode } from "react";
import FilterControls, { ProtocolSpotlight } from "./FilterControls";
import type { CardItem } from "./UseCaseCard";
import CardList from "./CardList";
import { matches, useDirectoryFilters } from "./useDirectoryFilters";
import { groupProtocols } from "@/lib/visual";

const LEVELS = ["Beginner", "Intermediate", "Advanced"];

export default function Directory({
  items,
  spotlight,
  children,
}: {
  items: CardItem[];
  spotlight: { id: string; count: number }[];
  children: ReactNode;
}) {
  const { filters, update, clear, active } = useDirectoryFilters();
  const scrolled = useRef(false);
  const grouped = groupProtocols(items.map((item) => item.protocols));
  const shown = items.filter((item) => matches(item, filters));
  const categories = [...new Set(items.map((item) => item.category))].map((name) => ({
    name,
    count: items.filter((item) => item.category === name).length,
  }));
  const levels = LEVELS.filter((name) => items.some((item) => item.difficulty === name)).map((name) => ({
    name,
    count: items.filter((item) => item.difficulty === name).length,
  }));

  useEffect(() => {
    if (scrolled.current || window.location.hash !== "#directory") return;
    if (!active && !filters.protocol) return;
    scrolled.current = true;
    document.getElementById("directory")?.scrollIntoView();
  }, [active, filters.protocol, filters.q, filters.category, filters.level]);

  return (
    <>
      <ProtocolSpotlight
        items={spotlight}
        active={filters.protocol}
        onPick={(id) => update({ protocol: filters.protocol.toLowerCase() === id.toLowerCase() ? "" : id })}
      />
      <FilterControls
        q={filters.q}
        category={filters.category}
        protocol={filters.protocol}
        level={filters.level}
        categories={categories}
        protocols={grouped.head.map((id) => ({ id, count: grouped.counts.get(id) ?? 0 }))}
        moreProtocols={grouped.tail.map((id) => ({ id, count: grouped.counts.get(id) ?? 0 }))}
        levels={levels}
        onChange={update}
      />
      {active ? null : children}
      <div className="section-head">
        <h2 id="directory">{active ? "Matching use cases" : "All use cases"}</h2>
      </div>
      <p className="result-line" aria-live="polite">{shown.length} use {shown.length === 1 ? "case" : "cases"}{active ? ` of ${items.length}` : ""}</p>
      {shown.length === 0 && <p className="empty">No use cases match these filters. <button type="button" onClick={clear}>Clear filters</button></p>}
      <CardList items={shown} />
    </>
  );
}
