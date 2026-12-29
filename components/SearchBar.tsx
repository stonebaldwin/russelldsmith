"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { searchDocs, type SearchDoc } from "@/lib/search";
import { cn } from "@/lib/cn";

let indexCache: Promise<SearchDoc[]> | null = null;
function loadIndex(): Promise<SearchDoc[]> {
  if (!indexCache) {
    indexCache = fetch("/search-index.json")
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => [] as SearchDoc[]);
  }
  return indexCache;
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.75" />
      <path d="M20.5 20.5L16 16" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

export function SearchBar() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [docs, setDocs] = useState<SearchDoc[]>([]);
  const [active, setActive] = useState(0);
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      loadIndex().then(setDocs);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const results = searchDocs(docs, q, 6);

  function close() {
    setOpen(false);
    setQ("");
  }
  function submit() {
    const query = q.trim();
    if (!query) return;
    const dest = results[active]?.u ?? `/search?q=${encodeURIComponent(query)}`;
    close();
    router.push(dest);
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Search guides"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm text-ink-dim transition-colors hover:bg-card-hover hover:text-ink"
      >
        <SearchIcon />
      </button>

      {open && (
        <div data-search-panel className="absolute top-[calc(100%+9px)] right-0 z-50 w-[30rem] overflow-hidden rounded-b-sm border border-t-0 border-line-strong bg-ground max-sm:fixed max-sm:inset-x-0 max-sm:top-16 max-sm:w-auto max-sm:rounded-none max-sm:border-x-0">
          <div className="flex items-center gap-3 px-4">
            <SearchIcon className="shrink-0 text-ink-dim" />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  submit();
                } else if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActive((a) => Math.min(a + 1, results.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActive((a) => Math.max(a - 1, 0));
                }
              }}
              placeholder="Search the guides"
              aria-label="Search guides"
              className="w-full bg-transparent py-3 text-lg text-ink outline-none placeholder:text-ink-dim"
            />
          </div>

          {q.trim() ? (
            <ul className="max-h-96 overflow-y-auto border-t border-line">
              {results.length ? (
                results.map((r, i) => (
                  <li key={r.u}>
                    <Link
                      href={r.u}
                      onClick={close}
                      onMouseEnter={() => setActive(i)}
                      className={cn(
                        "flex items-baseline justify-between gap-6 px-4 py-2.5 focus-visible:-outline-offset-2",
                        i === active && "bg-card-hover",
                      )}
                    >
                      <span className="line-clamp-1 font-medium text-ink">{r.t}</span>
                      {r.c[0] ? <span className="shrink-0 text-sm text-ink-dim">{r.c[0]}</span> : null}
                    </Link>
                  </li>
                ))
              ) : (
                <li className="px-4 py-3 text-ink-dim">No guides match &ldquo;{q}&rdquo;.</li>
              )}
              {results.length ? (
                <li className="border-t border-line">
                  <button
                    type="button"
                    onClick={submit}
                    className="block w-full cursor-pointer px-4 py-3 text-left text-brand transition-colors hover:bg-card-hover focus-visible:-outline-offset-2"
                  >
                    See all results for &ldquo;{q}&rdquo;
                  </button>
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>
      )}
    </div>
  );
}
