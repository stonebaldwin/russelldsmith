"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { LOAN_NAV } from "@/lib/routes";
import { Chevron } from "./Chevron";

/**
 * "Loan programs" in the desktop header: a disclosure button and a plain list.
 * The links are always in the HTML (just hidden), so they stay crawlable.
 */
export function LoanMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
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

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="loan-menu"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex min-h-11 cursor-pointer items-center gap-1.5 whitespace-nowrap transition-colors hover:text-ink",
          open ? "text-ink" : "text-ink-dim",
        )}
      >
        Loan programs
        <Chevron className={cn("transition-transform", open && "rotate-180")} />
      </button>
      <ul
        id="loan-menu"
        hidden={!open}
        className="absolute top-[calc(100%+9px)] -left-4 z-50 w-72 rounded-b-sm border border-t-0 border-line-strong bg-ground py-2"
      >
        {LOAN_NAV.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-ink transition-colors hover:bg-card-hover focus-visible:-outline-offset-2"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
