"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { searchDocs, type SearchDoc } from "@/lib/search";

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
    <div className="mx-auto max-w-4xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-24">
      <h1 className="h-page">Search guides</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const v = (inputRef.current?.value ?? "").trim();
          router.push(`/search?q=${encodeURIComponent(v)}`);
        }}
        className="mt-6 flex items-stretch gap-3"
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
        <button
          type="submit"
          className="btn btn-primary shrink-0 cursor-pointer"
        >
          Search
        </button>
      </form>

      {q ? (
        <p className="mt-8 text-base text-muted" role="status">
          {results.length} result{results.length === 1 ? "" : "s"} for &ldquo;{q}&rdquo;
        </p>
      ) : (
        <p className="mt-8 text-lg text-ink-soft">Type a search above to find a guide.</p>
      )}

      <ul className="mt-3 divide-y divide-line">
        {results.map((r) => (
          <li key={r.u} className="py-4">
            <h2 className="font-serif text-xl leading-snug font-semibold">
              <Link
                href={r.u}
                className="text-accent-2 underline decoration-1 underline-offset-4 hover:text-accent-deep hover:decoration-2"
              >
                {r.t}
              </Link>
            </h2>
            {r.d ? <p className="mt-1.5 line-clamp-2 text-base text-ink-soft">{r.d}</p> : null}
            {r.c[0] ? <p className="mt-1 text-sm text-muted">{r.c[0]}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
