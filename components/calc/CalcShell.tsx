"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Shared frame for every calculator: inputs on the left, the headline result on
 * the right, and any wide detail (tables, projections, scenarios) full-width
 * underneath.
 *
 * On mobile the columns stack, which would push the answer below a screenful of
 * inputs, so the headline also renders as a slim sticky bar under the site
 * header while you scroll the inputs.
 */
export function CalcShell({
  stickyLabel,
  stickyValue,
  inputs,
  result,
  details,
  footnote,
  onReset,
  onShare,
}: {
  stickyLabel: string;
  stickyValue: string;
  inputs: React.ReactNode;
  result: React.ReactNode;
  details?: React.ReactNode;
  footnote?: React.ReactNode;
  onReset: () => void;
  onShare: () => string;
}) {
  return (
    <div>
      {/* Mobile-only running total. `top-16` clears the sticky site header. */}
      <div className="sticky top-16 z-30 -mx-4 mb-6 border-b border-line bg-accent-light px-4 py-2.5 sm:-mx-6 sm:px-6 lg:hidden">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-base text-ink-soft">{stickyLabel}</span>
          <span className="num text-xl font-semibold text-accent-deep">{stickyValue}</span>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="space-y-7">{inputs}</div>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-1 border-t border-line pt-4">
            <button
              type="button"
              onClick={onReset}
              className="link inline-flex min-h-11 items-center"
            >
              Reset to defaults
            </button>
            <ShareButton onShare={onShare} />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">{result}</div>
        </div>
      </div>

      {details ? <div className="mt-14">{details}</div> : null}

      {footnote ? (
        <div className="mt-10 max-w-3xl border-t border-line pt-5 text-base text-muted">
          {footnote}
        </div>
      ) : null}
    </div>
  );
}

function ShareButton({ onShare }: { onShare: () => string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    const url = onShare();
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2500);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="link inline-flex min-h-11 items-center"
    >
      {state === "copied"
        ? "Link copied"
        : state === "failed"
          ? "Copy the address bar instead"
          : "Copy a link to these numbers"}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Result panel pieces                                                 */
/* ------------------------------------------------------------------ */

/** The answer: one large figure, then the lines that add up to it. */
export function ResultCard({
  label,
  value,
  sub,
  children,
  note,
}: {
  label: string;
  value: string;
  sub?: React.ReactNode;
  children?: React.ReactNode;
  note?: React.ReactNode;
}) {
  return (
    <div className="on-dark rounded-sm bg-accent-deep p-6 text-white sm:p-8">
      <p className="text-lg text-accent-light">{label}</p>
      <p className="num mt-1 text-[2.5rem] leading-tight font-semibold sm:text-[2.875rem]">
        {value}
      </p>
      {sub ? <p className="mt-2 text-base text-accent-light">{sub}</p> : null}
      {children ? (
        <dl className="num mt-6 divide-y divide-line-dark border-t border-line-dark text-base">
          {children}
        </dl>
      ) : null}
      {note ? <p className="mt-6 text-sm text-mist">{note}</p> : null}
    </div>
  );
}

/** One line in a ResultCard breakdown. `strong` is the total, double-ruled. */
export function ResultRow({
  label,
  value,
  strong,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  strong?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className={cn(strong ? "font-semibold text-white" : "text-accent-light")}>{label}</dt>
      <dd className={cn("text-right", strong ? "sum-rule pb-0.5 font-semibold" : "font-medium")}>
        {value}
      </dd>
    </div>
  );
}

/** One secondary figure (DSCR, cap rate and so on), for a row or grid of them. */
export function StatTile({
  label,
  value,
  tone = "neutral",
  hint,
}: {
  label: string;
  value: string;
  tone?: "neutral" | "good" | "warn" | "bad";
  hint?: string;
}) {
  const toneClass = {
    neutral: "text-ink",
    good: "text-accent-2",
    warn: "text-warn",
    bad: "text-danger",
  }[tone];
  return (
    <div className="border-t border-line-strong pt-3">
      <p className="text-base text-ink-soft">{label}</p>
      <p className={cn("num mt-1 text-2xl font-semibold", toneClass)}>{value}</p>
      {hint ? <p className="mt-1 text-sm text-muted">{hint}</p> : null}
    </div>
  );
}

/** Full-width detail section under the calculator. */
export function DetailSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12 first:mt-0">
      <h3 className="h-sub">{title}</h3>
      {description ? <p className="mt-2 max-w-3xl text-base text-muted">{description}</p> : null}
      <div className="mt-5">{children}</div>
    </section>
  );
}

/** Data table that scrolls inside its own box on phones. */
export function DataTable({
  label,
  head,
  rows,
  total,
}: {
  /** names the scroll region for keyboard and screen-reader users */
  label: string;
  head: React.ReactNode[];
  rows: React.ReactNode[][];
  /** first cell of the row that holds the final total, if there is one */
  total?: string;
}) {
  return (
    <div
      className={cn("table-scroll", head.length === 2 && "max-w-2xl", head.length === 3 && "max-w-3xl")}
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <table className="data-table [&_tbody_th]:min-w-24">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className={cn(i > 0 && "is-num")}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => {
            const isTotal = total !== undefined && row[0] === total;
            return (
              <tr key={r}>
                {row.map((cell, c) =>
                  c === 0 ? (
                    <th key={c} scope="row" className={cn(isTotal && "font-semibold!")}>
                      {cell}
                    </th>
                  ) : (
                    <td key={c} className={cn("is-num", isTotal && "font-semibold")}>
                      {isTotal ? <span className="sum-rule pb-0.5">{cell}</span> : cell}
                    </td>
                  ),
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Switches between detail views. Plain pressed buttons, so no tab-key traps. */
export function Tabs({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div role="group" aria-label="Choose a view" className="flex flex-wrap gap-x-6 gap-y-1">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          aria-pressed={t.id === active}
          onClick={() => onChange(t.id)}
          className={cn(
            "min-h-11 border-b-2 text-base font-medium transition-colors",
            t.id === active
              ? "border-accent text-ink"
              : "border-transparent text-accent-2 underline decoration-1 underline-offset-4 hover:text-accent-deep",
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
