"use client";

import { searchRecords, type SearchHit, type SearchRecord } from "@/lib/search-match";

export type { SearchHit, SearchRecord };

let cache: Promise<SearchRecord[]> | null = null;

/** Loads the build-time index once per page session. */
export function loadIndex(): Promise<SearchRecord[]> {
  if (!cache) {
    cache = fetch("/search-index.json")
      .then((response) => {
        if (!response.ok) throw new Error(`Search index ${response.status}`);
        return response.json() as Promise<SearchRecord[]>;
      })
      .catch((error) => {
        cache = null;
        throw error;
      });
  }
  return cache;
}

export { searchRecords };
