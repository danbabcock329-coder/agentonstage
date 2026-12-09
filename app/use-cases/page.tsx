import type { Metadata } from "next";
import HeroStage from "@/components/StageArt";
import UseCaseIndex from "@/components/UseCaseIndex";
import { CATEGORY_HUBS, FEED_PATH, SITE_URL, cardFields, getAll } from "@/lib/content";

const title = "All use cases";
const description = "Every sourced AgentOnStage use case for live events and stage tech, grouped by show control, LED and video, audio, lighting, TouchDesigner, and production ops.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/use-cases", types: { "application/feed+json": FEED_PATH } },
  openGraph: { type: "website", url: "/use-cases", title, description, siteName: "AgentOnStage" },
  twitter: { card: "summary_large_image", title, description },
};

export default function UseCasesIndex() {
  const all = getAll();
  const url = `${SITE_URL}/use-cases`;
  const ordered = CATEGORY_HUBS.flatMap((hub) => all.filter((useCase) => useCase.category === hub.name));
  const known = new Set<string>(CATEGORY_HUBS.map((hub) => hub.name));
  const extras = all.filter((useCase) => !known.has(useCase.category));
  const listed = [...ordered, ...extras];
  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: listed.length,
      itemListElement: listed.map((useCase, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: useCase.title,
        url: `${SITE_URL}/use-cases/${useCase.slug}`,
      })),
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <header className="hero-hub">
        <div className="hero-grid">
          <div>
            <p className="kicker">Directory</p>
            <h1>{title}</h1>
            <p>{description}</p>
            <ul className="stats">
              <li><strong>{all.length}</strong><span>use cases</span></li>
              <li><strong>{CATEGORY_HUBS.length}</strong><span>departments</span></li>
            </ul>
          </div>
          <HeroStage />
        </div>
      </header>
      <UseCaseIndex
        items={all.map(cardFields)}
        departments={CATEGORY_HUBS.map((hub) => ({ name: hub.name, href: `/${hub.slug}` }))}
      />
    </>
  );
}
