"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LOAN_NAV, PRIMARY_NAV } from "@/lib/routes";
import { CTA } from "@/lib/site";
import { Chevron } from "./Chevron";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-ink hover:bg-accent-pale"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          )}
        </svg>
      </button>
      {open && (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-line bg-canvas"
        >
          <nav className="mx-auto max-w-6xl px-4 pt-2 pb-6 sm:px-6" aria-label="Primary">
            <details className="disclosure border-b border-line">
              <summary className="py-2 text-lg font-medium text-ink">
                Loan programs
                <Chevron />
              </summary>
              <ul className="pb-3">
                {LOAN_NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={close} className="block py-2.5 pl-4 text-base text-ink-soft">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                className="block border-b border-line py-3.5 text-lg font-medium text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link href={CTA.href} onClick={close} className="btn btn-primary mt-6 w-full">
              {CTA.label}
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
