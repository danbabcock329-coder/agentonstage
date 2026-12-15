/** Client-safe search types and matching (no Node imports). */
/** t=title, u=url, k=kind, c=category, n=names (tools, labels, aliases). */
export type SearchRecord = { t: string; u: string; k: string; c: string; n: string[] };
export type SearchHit = SearchRecord & { score: number };

export function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9+#.]+/g, " ")
    .trim();
}

/** Every query word must appear in the title, names or category. Title matches rank first. */
export function searchRecords(records: SearchRecord[], query: string, limit = 50): SearchHit[] {
  const q = normalize(query);
  if (!q) return [];
  const words = q.split(" ").filter(Boolean);
  const hits: SearchHit[] = [];
  for (const record of records) {
    const title = normalize(record.t);
    const names = record.n.map(normalize);
    const nameText = names.join(" ");
    const category = normalize(record.c);
    const hay = `${title} ${nameText} ${category}`;
    if (!words.every((word) => hay.includes(word))) continue;
    let score = 0;
    if (title === q) score += 100;
    if (title.startsWith(q)) score += 60;
    if (title.includes(q)) score += 40;
    if (names.some((name) => name === q)) score += 45;
    if (nameText.includes(q)) score += 15;
    for (const word of words) {
      if (title.split(" ").some((part) => part.startsWith(word))) score += 12;
      else if (title.includes(word)) score += 6;
      if (names.some((name) => name.split(" ").some((part) => part.startsWith(word)))) score += 5;
    }
    if (record.k === "Free download") score += 3;
    hits.push({ ...record, score });
  }
  return hits.sort((a, b) => b.score - a.score || a.t.localeCompare(b.t)).slice(0, limit);
}
