import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHead } from "@/components/PageHead";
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
        <div className="wrap pb-16 lg:pb-28">
          <PageHead title="Search guides" />
          <p className="mt-6 text-ink-dim">Loading the guide list…</p>
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
