"use client";

import FilterControls from "./FilterControls";
import CardList from "./CardList";
import type { CardItem } from "./UseCaseCard";
import { matches, useDirectoryFilters } from "./useDirectoryFilters";
import { groupProtocols } from "@/lib/visual";

const LEVELS = ["Beginner", "Intermediate", "Advanced"];

export type IndexDepartment = { name: string; href: string };

export default function UseCaseIndex({ items, departments }: { items: CardItem[]; departments: IndexDepartment[] }) {
  const { filters, update, clear, active } = useDirectoryFilters();
  const grouped = groupProtocols(items.map((item) => item.protocols));
  const shown = items.filter((item) => matches(item, filters));
  const known = new Set(departments.map((department) => department.name));
  const extras = [...new Set(items.map((item) => item.category).filter((name) => !known.has(name)))].sort();
  const categories = [...departments.map((department) => department.name), ...extras]
    .map((name) => ({ name, count: items.filter((item) => item.category === name).length }))
    .filter((item) => item.count > 0);
  const levels = LEVELS.filter((name) => items.some((item) => item.difficulty === name)).map((name) => ({
    name,
    count: items.filter((item) => item.difficulty === name).length,
  }));
  const groups = [...departments, ...extras.map((name) => ({ name, href: `/?q=${encodeURIComponent(name)}` }))]
    .map((department) => ({ ...department, entries: shown.filter((item) => item.category === department.name) }))
    .filter((department) => department.entries.length > 0);

  return (
    <>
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
      <p className="result-line" aria-live="polite">{shown.length} use {shown.length === 1 ? "case" : "cases"}{active ? ` of ${items.length}` : ""}</p>
      {shown.length === 0 && <p className="empty">No use cases match these filters. <button type="button" onClick={clear}>Clear filters</button></p>}
      {groups.map((group) => {
        const headingId = `dept-${group.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        return (
          <section key={group.name} aria-labelledby={headingId}>
            <div className="section-head">
              <h2 id={headingId}>{group.name}</h2>
              <p>{group.entries.length} · <a href={group.href}>{group.name} department</a></p>
            </div>
            <CardList items={group.entries} />
          </section>
        );
      })}
    </>
  );
}
