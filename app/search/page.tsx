import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/SearchResults";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false, follow: true },
  alternates: { canonical: "/search/" },
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-24">
          <h1 className="h-page">Search guides</h1>
          <p className="mt-6 text-lg text-ink-soft">Loading the guide list…</p>
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
