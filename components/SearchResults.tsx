"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { searchDocs, type SearchDoc } from "@/lib/search";
import { PageHead } from "./PageHead";

export function SearchResults() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  const [docs, setDocs] = useState<SearchDoc[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    fetch("/search-index.json")
      .then((r) => (r.ok ? r.json() : []))
      .then(setDocs)
      .catch(() => {});
  }, []);

  const results = searchDocs(docs, q, 60);

  return (
    <div className="wrap pb-16 lg:pb-28">
      <PageHead title="Search guides" />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const v = (inputRef.current?.value ?? "").trim();
          router.push(`/search?q=${encodeURIComponent(v)}`);
        }}
        className="mt-6 flex max-w-[37.75rem] items-stretch gap-2"
        role="search"
      >
        <input
          ref={inputRef}
          key={q}
          defaultValue={q}
          placeholder="Search VA, USDA, FHA, credit…"
          aria-label="Search guides"
          className="field mt-0!"
        />
        <button type="submit" className="btn btn-primary min-h-11! shrink-0 cursor-pointer">
          Search
        </button>
      </form>

      <p className="mt-10 border-b border-line pb-4 text-ink-dim" role="status">
        {q ? (
          <>
            {results.length} result{results.length === 1 ? "" : "s"} for &ldquo;{q}&rdquo;
          </>
        ) : (
          "Type a search above to find a guide."
        )}
      </p>

      <ul className="rows">
        {results.map((r) => (
          <li key={r.u}>
            <Link href={r.u} className="row lg:grid-cols-4 lg:py-5">
              <div className="lg:col-span-3 lg:pr-12">
                <h2 className="h-sub text-pretty">{r.t}</h2>
                {r.d ? <p className="line-clamp-2 text-ink-dim lg:line-clamp-1">{r.d}</p> : null}
              </div>
              {r.c[0] ? <p className="text-sm text-ink-dim lg:text-base">{r.c[0]}</p> : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
