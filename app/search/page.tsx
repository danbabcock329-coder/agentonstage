import type { Metadata } from "next";
import { Suspense } from "react";
import SearchResults from "@/components/SearchResults";

export const metadata: Metadata = {
  title: "Search by name",
  description: "Find AgentOnStage use cases, gear and downloads by name.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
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
