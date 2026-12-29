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

/** The headings the sidebar lists. */
function listed(items: TocItem[]): TocItem[] {
  return items.length > MAX_ITEMS ? sectionsOnly(items) : items;
}

/** Desktop: stays beside the article and marks the section being read. */
export function TableOfContents({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    // A heading counts as passed once it is above a line 30% down the screen.
    // The last one passed is the section being read, whichever way you scroll.
    const list = listed(items);
    const passed = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) passed.add(e.target.id);
          else passed.delete(e.target.id);
        }
        setActive(list.findLast((item) => passed.has(item.id))?.id ?? "");
      },
      { rootMargin: "1000000px 0px -70% 0px" },
    );
    for (const item of list) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  if (items.length < MIN_ITEMS) return null;
  const shown = listed(items);

  return (
    <nav aria-labelledby="toc-h" className="text-sm">
      <h2 id="toc-h" className="font-medium text-ink">
        On this page
      </h2>
      <ul className="mt-2">
        {shown.map((item) => {
          const reading = active === item.id;
          return (
            <li key={item.id} className={item.depth === 3 ? "pl-4" : undefined}>
              <a
                href={`#${item.id}`}
                aria-current={reading ? "location" : undefined}
                className={cn(
                  "relative block py-1.5 transition-colors",
                  // The tick hangs in the margin, so the text never moves.
                  "before:absolute before:top-[15px] before:-left-4 before:h-0.5 before:w-2 before:transition-colors",
                  reading ? "text-brand before:bg-brand" : "text-ink-dim hover:text-ink",
                )}
              >
                {item.text}
              </a>
            </li>
          );
        })}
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
      <summary className="h-sub">
        <span>
          On this page <span className="font-normal text-ink-dim">{shown.length} sections</span>
        </span>
        <Chevron />
      </summary>
      <nav aria-label="On this page">
        <ul className="pb-3">
          {shown.map((item) => (
            <li key={item.id} className={item.depth === 3 ? "pl-4" : undefined}>
              <a href={`#${item.id}`} className="flex min-h-11 items-center border-t border-line py-2 text-ink-dim">
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
