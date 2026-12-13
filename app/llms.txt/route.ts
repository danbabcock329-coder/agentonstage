import { getAll, SITE_URL, CATEGORIES, CATEGORY_HUBS } from "@/lib/content";
export const dynamic = "force-static";
export function GET() {
  const all = getAll();
  const known = new Set<string>(CATEGORIES);
  const extra = [...new Set(all.map((useCase) => useCase.category).filter((category) => !known.has(category)))];
  const sections = [...CATEGORIES, ...extra];
  const departments = CATEGORY_HUBS.map((hub) => `- [${hub.name}](${SITE_URL}/${hub.slug}): ${hub.intro}`).join("\n");
  const txt = `# AgentOnStage\n\n> A directory of AI agent use cases for live events and stage tech: show control, LED/video, audio (incl. Behringer X32), lighting, TouchDesigner and production ops.\n\nJSON: ${SITE_URL}/api/use-cases.json\nJSON Feed: ${SITE_URL}/feed.json\nUse-case index: ${SITE_URL}/use-cases\nSitemap: ${SITE_URL}/sitemap.xml\n\n## Departments\n\n${departments}\n\n` + sections.map((category) => `## ${category}\n\n` + all.filter((useCase) => useCase.category === category).map((useCase) => `- [${useCase.title}](${SITE_URL}/use-cases/${useCase.slug}): ${useCase.summary}`).join("\n")).join("\n\n") + "\n";
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
