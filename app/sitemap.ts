import type { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { CATEGORY_HUBS, getAll, SITE_URL } from "@/lib/content";

const STATIC_PAGES: { file: string; path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { file: "app/page.tsx", path: "", priority: 1, changeFrequency: "weekly" },
  { file: "app/tested/page.tsx", path: "/tested", priority: 0.8, changeFrequency: "weekly" },
  { file: "app/submit/page.tsx", path: "/submit", priority: 0.4, changeFrequency: "monthly" },
  { file: "app/sponsor/page.tsx", path: "/sponsor", priority: 0.3, changeFrequency: "monthly" },
  { file: "app/privacy/page.tsx", path: "/privacy", priority: 0.2, changeFrequency: "monthly" },
  { file: "app/terms/page.tsx", path: "/terms", priority: 0.2, changeFrequency: "monthly" },
  { file: "app/accessibility/page.tsx", path: "/accessibility", priority: 0.2, changeFrequency: "monthly" },
];

function latestCommitDates(): Map<string, Date> {
  const dates = new Map<string, Date>();
  try {
    const out = execFileSync("git", ["log", "--pretty=format:COMMIT %cI", "--name-only"], {
      cwd: process.cwd(),
      encoding: "utf8",
      maxBuffer: 20 * 1024 * 1024,
      stdio: ["ignore", "pipe", "ignore"],
    });
    let current: Date | null = null;
    for (const line of out.split("\n")) {
      if (line.startsWith("COMMIT ")) {
        const parsed = new Date(line.slice("COMMIT ".length).trim());
        current = Number.isNaN(parsed.getTime()) ? null : parsed;
        continue;
      }
      if (!line.trim() || !current || dates.has(line)) continue;
      dates.set(line, current);
    }
  } catch {
    // Fall back to file mtimes when git history is unavailable.
  }
  return dates;
}

function modified(dates: Map<string, Date>, rel: string): Date | undefined {
  const fromGit = dates.get(rel);
  if (fromGit) return fromGit;
  const abs = path.join(process.cwd(), rel);
  if (fs.existsSync(abs)) return fs.statSync(abs).mtime;
  return undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const dates = latestCommitDates();
  const staticEntries: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => {
    const lastModified = modified(dates, page.file);
    return {
      url: `${SITE_URL}${page.path}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    };
  });
  const all = getAll();
  const hubs: MetadataRoute.Sitemap = CATEGORY_HUBS.map((hub) => {
    const stamps = all
      .filter((useCase) => useCase.category === hub.name)
      .map((useCase) => modified(dates, `content/use-cases/${useCase.slug}.md`))
      .filter((stamp): stamp is Date => stamp instanceof Date);
    const lastModified = stamps.reduce<Date | undefined>((max, stamp) => (!max || stamp > max ? stamp : max), undefined)
      ?? modified(dates, "app/[hub]/page.tsx");
    return {
      url: `${SITE_URL}/${hub.slug}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    };
  });
  const rigModified = modified(dates, "app/rig/page.tsx");
  const rig: MetadataRoute.Sitemap = [{
    url: `${SITE_URL}/rig`,
    ...(rigModified ? { lastModified: rigModified } : {}),
    changeFrequency: "weekly",
    priority: 0.6,
  }];
  const toolsModified = modified(dates, "app/downloads/switcharoo/page.tsx");
  const snifferModified = modified(dates, "app/downloads/x32-sniffer/page.tsx");
  const danteModified = modified(dates, "app/downloads/dante-quickstart/page.tsx");
  const consoleAssistantModified = modified(dates, "app/downloads/console-assistant/page.tsx");
  const stagefxModified = modified(dates, "app/downloads/stagefx/page.tsx");
  const tools: MetadataRoute.Sitemap = [{
    url: `${SITE_URL}/downloads/x32-sniffer`,
    ...(snifferModified ? { lastModified: snifferModified } : {}),
    changeFrequency: "monthly",
    priority: 0.6,
  }, {
    url: `${SITE_URL}/downloads/switcharoo`,
    ...(toolsModified ? { lastModified: toolsModified } : {}),
    changeFrequency: "monthly",
    priority: 0.6,
  }, {
    url: `${SITE_URL}/downloads/dante-quickstart`,
    ...(danteModified ? { lastModified: danteModified } : {}),
    changeFrequency: "monthly",
    priority: 0.6,
  }, {
    url: `${SITE_URL}/downloads/console-assistant`,
    ...(consoleAssistantModified ? { lastModified: consoleAssistantModified } : {}),
    changeFrequency: "monthly",
    priority: 0.6,
  }, {
    url: `${SITE_URL}/downloads/stagefx`,
    ...(stagefxModified ? { lastModified: stagefxModified } : {}),
    changeFrequency: "monthly",
    priority: 0.6,
  }];
  const useCases: MetadataRoute.Sitemap = all.map((useCase) => {
    const lastModified = modified(dates, `content/use-cases/${useCase.slug}.md`);
    return {
      url: `${SITE_URL}/use-cases/${useCase.slug}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    };
  });
  const newest = useCases.reduce<Date | undefined>((max, entry) => {
    const stamp = entry.lastModified;
    if (!(stamp instanceof Date)) return max;
    if (!max || stamp > max) return stamp;
    return max;
  }, undefined);
  const generated: MetadataRoute.Sitemap = [
    { file: "app/llms.txt/route.ts", path: "/llms.txt", priority: 0.3 },
    { file: "app/feed.json/route.ts", path: "/feed.json", priority: 0.5 },
  ].map((page) => {
    const lastModified = newest ?? modified(dates, page.file);
    return {
      url: `${SITE_URL}${page.path}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "weekly" as const,
      priority: page.priority,
    };
  });
  const indexModified = modified(dates, "app/use-cases/page.tsx");
  const index: MetadataRoute.Sitemap = [{
    url: `${SITE_URL}/use-cases`,
    ...(indexModified ? { lastModified: indexModified } : {}),
    changeFrequency: "weekly",
    priority: 0.9,
  }];
  return [...staticEntries, ...index, ...hubs, ...rig, ...tools, ...generated, ...useCases];
}
