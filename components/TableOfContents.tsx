"use client";

import { useEffect, useRef, useState } from "react";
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
  const listRef = useRef<HTMLUListElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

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

  // One mark slides along the line to the section being read.
  useEffect(() => {
    function place() {
      const mark = markRef.current;
      const link = listRef.current?.querySelector<HTMLElement>("[aria-current]");
      if (!mark) return;
      mark.style.opacity = link ? "1" : "0";
      if (!link) return;
      mark.style.height = `${link.offsetHeight}px`;
      mark.style.transform = `translateY(${link.offsetTop}px)`;
    }
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  if (items.length < MIN_ITEMS) return null;
  const shown = listed(items);

  return (
    <nav aria-labelledby="toc-h" className="text-sm">
      <h2 id="toc-h" className="font-medium text-ink">
        On this page
      </h2>
      <ul ref={listRef} className="relative mt-3 border-l border-line">
        <li
          aria-hidden="true"
          className="absolute top-0 -left-px list-none"
        >
          <span
            ref={markRef}
            className="block w-0.5 bg-brand opacity-0 transition-[transform,height,opacity] duration-300"
          />
        </li>
        {shown.map((item) => {
          const reading = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={reading ? "location" : undefined}
                className={cn(
                  "block py-1.5 text-pretty transition-colors",
                  item.depth === 3 ? "pl-8" : "pl-4",
                  reading ? "text-ink" : "text-ink-dim hover:text-ink",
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

/** Phones and tablets: the same list, closed until asked for, as the last row of the facts strip. */
export function MobileTableOfContents({ items }: { items: TocItem[] }) {
  if (items.length < MIN_ITEMS) return null;
  const shown = sectionsOnly(items);
  return (
    <details className="disclosure border-b border-line lg:hidden">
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
