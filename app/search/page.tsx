import type { Metadata } from "next";
import { Suspense } from "react";
import SearchResults from "@/components/SearchResults";
import { FEED_PATH } from "@/lib/content";

const title = "Search by name";
const description = "Find AgentOnStage use cases, gear and downloads by name.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/search", types: { "application/feed+json": FEED_PATH } },
  robots: { index: false, follow: true },
  openGraph: { type: "website", siteName: "AgentOnStage", url: "/search", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function SearchPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">Search</p>
        <h1>Search by name</h1>
        <p>Find a use case, console, brand or tool by name.</p>
      </header>
      <Suspense fallback={null}>
        <SearchResults />
      </Suspense>
    </>
  );
}
