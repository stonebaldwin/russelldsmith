"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { CHOICE, CHOSEN, NOT_CHOSEN } from "@/components/choice";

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
      <div className="sticky top-16 z-30 -mx-4 mb-6 border-b border-line bg-ground px-4 py-3 sm:-mx-6 sm:px-6 lg:hidden">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-ink-dim">{stickyLabel}</span>
          <span className="num text-lg font-medium">{stickyValue}</span>
        </div>
      </div>

      <div className="cols gap-y-10!">
        <div className="lg:col-span-2 lg:pr-6">
          <div className="space-y-8">{inputs}</div>
          <div className="mt-8 flex flex-wrap gap-2">
            <button type="button" onClick={onReset} className="btn btn-key cursor-pointer">
              Reset to defaults
            </button>
            <ShareButton onShare={onShare} />
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-22">{result}</div>
        </div>
      </div>

      {/* Detail sections sit two to a row on desktop. */}
      {details ? <div className="cols mt-16 gap-y-12!">{details}</div> : null}

      {footnote ? <p className="mt-10 max-w-[45rem] text-sm text-ink-dim">{footnote}</p> : null}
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
    <button type="button" onClick={copy} className="btn btn-key cursor-pointer">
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
    <div className="on-dark rounded-sm bg-ground p-6 sm:p-8">
      <p className="text-ink-dim">{label}</p>
      <p className="kpi mt-3 text-[2.75rem]! sm:text-[4rem]!">{value}</p>
      {sub ? <p className="mt-3 text-ink-dim">{sub}</p> : null}
      {children ? <dl className="mt-8 divide-y divide-line border-t border-line">{children}</dl> : null}
      {note ? <p className="mt-4 border-t border-line pt-4 text-sm text-ink-dim">{note}</p> : null}
    </div>
  );
}

/** One line in a ResultCard breakdown. `strong` is the total. */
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
    <div className={cn("flex items-baseline justify-between gap-4 py-3", strong && "font-medium")}>
      <dt className={strong ? undefined : "text-ink-dim"}>{label}</dt>
      <dd className="num text-right">{value}</dd>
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
    good: "text-brand",
    warn: "text-warn",
    bad: "text-danger",
  }[tone];
  return (
    <div>
      <p className="text-ink-dim">{label}</p>
      <p className={cn("num mt-1 text-[1.75rem] leading-8", toneClass)}>{value}</p>
      {hint ? <p className="mt-1 text-sm text-ink-dim">{hint}</p> : null}
    </div>
  );
}

/** A titled block under the calculator, half the page wide on desktop. */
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
    <section className="min-w-0 lg:col-span-2">
      <div className="rule pb-4">
        <h3 className="h-section is-small">{title}</h3>
      </div>
      {/* The figures come first, so two sections side by side start on one line. */}
      <div className="mt-4">{children}</div>
      {description ? <p className="mt-4 max-w-[35rem] text-sm text-ink-dim">{description}</p> : null}
    </section>
  );
}

/** "$1,250", "−$300", "6.5%": set with even-width digits. Cells with words are not. */
const isFigure = (cell: React.ReactNode) =>
  typeof cell === "string" && /^[+−-]?\$?\d/.test(cell) && !/[a-z]{3}/i.test(cell);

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
      className={cn("table-scroll", head.length < 4 && "max-w-[45rem]")}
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
                    <th key={c} scope="row" className={cn(!isTotal && "font-normal!")}>
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={c}
                      className={cn("is-num", isFigure(cell) && "is-figure", isTotal && "font-medium")}
                    >
                      {cell}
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
    <div
      role="group"
      aria-label="Choose a view"
      className="grid auto-cols-fr grid-flow-col gap-px overflow-hidden rounded-sm"
    >
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          aria-pressed={t.id === active}
          onClick={() => onChange(t.id)}
          className={cn(CHOICE, "max-sm:px-2 max-sm:text-sm", t.id === active ? CHOSEN : NOT_CHOSEN)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
