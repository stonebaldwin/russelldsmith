"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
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
        className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-base font-medium whitespace-nowrap text-ink-soft hover:text-accent-deep"
      >
        Loan programs
        <Chevron className={open ? "rotate-180" : undefined} />
      </button>
      <ul
        id="loan-menu"
        hidden={!open}
        className="absolute top-full left-0 z-50 mt-2 w-72 rounded-sm border border-line-strong bg-surface py-2"
      >
        {LOAN_NAV.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-5 py-2.5 text-base text-ink hover:bg-accent-pale hover:text-accent-deep hover:underline hover:underline-offset-3"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
