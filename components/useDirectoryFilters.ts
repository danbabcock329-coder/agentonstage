"use client";

import { useEffect, useState } from "react";

export type Filters = { q: string; category: string; protocol: string; level: string };

export const EMPTY_FILTERS: Filters = { q: "", category: "", protocol: "", level: "" };

export type Filterable = {
  title: string;
  summary: string;
  tools: string[];
  difficulty: string;
  category: string;
  protocols: string[];
  ports: string[];
};

function readFromLocation(): Filters {
  const params = new URLSearchParams(window.location.search);
  return {
    q: params.get("q") ?? "",
    category: params.get("category") ?? "",
    protocol: params.get("protocol") ?? "",
    level: params.get("level") ?? "",
  };
}

export function isActive(filters: Filters) {
  return Boolean(filters.q.trim() || filters.category || filters.protocol || filters.level);
}

export function matches(item: Filterable, filters: Filters) {
  if (filters.category && item.category !== filters.category) return false;
  if (filters.level && item.difficulty !== filters.level) return false;
  if (filters.protocol && !item.protocols.some((name) => name.toLowerCase() === filters.protocol.toLowerCase())) return false;
  const q = filters.q.trim().toLowerCase();
  if (!q) return true;
  const hay = `${item.title} ${item.summary} ${item.tools.join(" ")} ${item.difficulty} ${item.category} ${item.protocols.join(" ")} ${item.ports.join(" ")}`.toLowerCase();
  return hay.includes(q);
}

export function useDirectoryFilters() {
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);

  useEffect(() => {
    function read() { setFilters(readFromLocation()); }
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  function write(next: Filters) {
    setFilters(next);
    const params = new URLSearchParams();
    if (next.q.trim()) params.set("q", next.q.trim());
    if (next.category) params.set("category", next.category);
    if (next.protocol) params.set("protocol", next.protocol);
    if (next.level) params.set("level", next.level);
    const qs = params.toString();
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", url);
  }

  function update(partial: Partial<Filters>) {
    write({ ...filters, ...partial });
  }

  return { filters, update, clear: () => write(EMPTY_FILTERS), active: isActive(filters) };
}
