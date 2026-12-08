"use client";

import FilterControls from "./FilterControls";
import UseCaseCard, { type CardItem } from "./UseCaseCard";
import CardList from "./CardList";
import { matches, useDirectoryFilters } from "./useDirectoryFilters";
import { groupProtocols } from "@/lib/visual";

const LEVELS = ["Beginner", "Intermediate", "Advanced"];

export default function ListFilter({ items }: { items: CardItem[] }) {
  const { filters, update, clear, active } = useDirectoryFilters();
  const grouped = groupProtocols(items.map((item) => item.protocols));
  const shown = items.filter((item) => matches(item, filters));
  const tested = shown.filter((item) => item.tested_on_rig);
  const rest = shown.filter((item) => !item.tested_on_rig);
  const levels = LEVELS.filter((name) => items.some((item) => item.difficulty === name)).map((name) => ({
    name,
    count: items.filter((item) => item.difficulty === name).length,
  }));

  return (
    <>
      <FilterControls
        q={filters.q}
        category=""
        protocol={filters.protocol}
        level={filters.level}
        protocols={grouped.head.map((id) => ({ id, count: grouped.counts.get(id) ?? 0 }))}
        moreProtocols={grouped.tail.map((id) => ({ id, count: grouped.counts.get(id) ?? 0 }))}
        levels={levels}
        onChange={update}
      />
      {active && <p className="result-line" aria-live="polite">{shown.length} of {items.length} use cases</p>}
      {shown.length === 0 && <p className="empty">No use cases match these filters. <button type="button" onClick={clear}>Clear filters</button></p>}
      {tested.length > 0 && (
        <section>
          <h2>Tested on a real rig</h2>
          <ul className="stack">
            {tested.map((item) => <li key={item.slug}><UseCaseCard item={item} showPhotos /></li>)}
          </ul>
        </section>
      )}
      {rest.length > 0 && <CardList items={rest} />}
    </>
  );
}
