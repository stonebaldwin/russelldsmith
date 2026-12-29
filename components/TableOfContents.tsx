"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import type { TocItem } from "@/lib/toc";
import { Chevron } from "./Chevron";

/** A contents list is only worth the space with three or more headings. */
const MIN_ITEMS = 3;
/** Past this many headings the sidebar drops to sections only. */
const MAX_ITEMS = 14;

function sectionsOnly(items: TocItem[]): TocItem[] {
  const sections = items.filter((i) => i.depth === 2);
  return sections.length >= 2 ? sections : items;
}

/** Desktop: stays beside the article and marks the section being read. */
export function TableOfContents({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  if (items.length < MIN_ITEMS) return null;
  const shown = items.length > MAX_ITEMS ? sectionsOnly(items) : items;

  return (
    <nav aria-labelledby="toc-h">
      <h2 id="toc-h" className="font-serif text-lg font-semibold text-accent-deep">
        On this page
      </h2>
      <ul className="mt-2 text-base leading-snug">
        {shown.map((item) => (
          <li key={item.id} className={item.depth === 3 ? "pl-4" : undefined}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={cn(
                "block py-1.5 underline-offset-3 hover:text-accent-deep hover:underline",
                active === item.id ? "font-semibold text-accent underline" : "text-muted",
              )}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Phones and tablets: the same list, closed until asked for. */
export function MobileTableOfContents({ items }: { items: TocItem[] }) {
  if (items.length < MIN_ITEMS) return null;
  const shown = sectionsOnly(items);
  return (
    <details className="disclosure border-y border-line lg:hidden">
      <summary className="py-2 text-base font-semibold text-ink">
        <span>
          On this page <span className="font-normal text-muted">({shown.length} sections)</span>
        </span>
        <Chevron />
      </summary>
      <nav aria-label="On this page">
        <ul className="pb-3 text-base leading-snug">
          {shown.map((item) => (
            <li key={item.id} className={item.depth === 3 ? "pl-4" : undefined}>
              <a href={`#${item.id}`} className="flex min-h-11 items-center py-2 text-accent-2 underline underline-offset-3">
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
