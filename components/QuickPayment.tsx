"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { computePayment } from "@/lib/calc/mortgage";
import { DEFAULTS } from "@/lib/calc/rates";
import { usd } from "@/lib/calc/format";
import { calculatorPath } from "@/lib/calculators";
import { Range } from "./calc/Range";
import { Arrow } from "./Arrow";

/**
 * A working cut of the payment calculator for the homepage: same model, same
 * starting numbers, three sliders. "Full breakdown" opens the real one with
 * whatever is set here (it reads price, downPct and rate from the address).
 */
export function QuickPayment() {
  const [price, setPrice] = useState(DEFAULTS.homePrice);
  const [downPct, setDownPct] = useState(DEFAULTS.downPct);
  const [rate, setRate] = useState(DEFAULTS.rate);

  // Keep the comparison on this page only, in the same whole dollars as the output.
  const [baseline, setBaseline] = useState<{ monthly: number; price: number; downPct: number; rate: number } | null>(null);
  const down = (price * downPct) / 100;
  const r = computePayment({
    program: "conventional",
    homePrice: price,
    downPayment: down,
    rate,
    termYears: DEFAULTS.termYears,
    propertyTaxPct: DEFAULTS.propertyTaxPct,
    insuranceAnnual: DEFAULTS.insuranceAnnual,
    hoaMonthly: DEFAULTS.hoaMonthly,
  });
  const monthly = Math.round(r.total);
  const difference = baseline === null ? 0 : monthly - baseline.monthly;
  const parts = [
    { label: "Principal and interest", value: r.principalAndInterest, fill: "bg-brand" },
    { label: "Property tax", value: r.propertyTax, fill: "bg-ink" },
    { label: "Home insurance", value: r.insurance, fill: "bg-[#767676]" },
    { label: "Mortgage insurance", value: r.mortgageInsurance, fill: "bg-[#b5b5b5]" },
  ];

  const changed = Object.entries({
    price: [price, DEFAULTS.homePrice],
    downPct: [downPct, DEFAULTS.downPct],
    rate: [rate, DEFAULTS.rate],
  }).filter(([, [now, start]]) => now !== start);
  const query = new URLSearchParams(changed.map(([k, [now]]) => [k, String(now)])).toString();
  const href = `${calculatorPath("payment")}${query ? `?${query}` : ""}`;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-sm border border-line-strong">
      <div className="bg-deck p-5 sm:p-8">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="h-sub">Estimated monthly payment</h3>
          <p className="text-ink-dim">
            <span className="num">{usd(r.loanAmount)}</span> loan
          </p>
        </div>
        <output className="kpi mt-4 block">
          <span className="text-ink-dim">$</span>
          {monthly.toLocaleString("en-US")}
          <span className="ml-1.5 text-[1.25rem] font-normal tracking-normal text-ink-dim">/mo</span>
        </output>

        <div className="mt-2 flex min-h-11 flex-wrap items-center justify-between gap-x-3 text-sm">
          <p aria-live="polite" className="min-w-[min(100%,17rem)] text-ink-dim">
            {baseline === null
              ? "Want to try a different down payment?"
              : difference === 0
                ? `Starting payment: ${usd(baseline.monthly)}/mo`
                : `${usd(Math.abs(difference))} ${difference > 0 ? "more" : "less"} than ${usd(baseline.monthly)}/mo`}
          </p>
          <div className="flex gap-4">
            {baseline && (
              <button
                type="button"
                className="link min-h-11 cursor-pointer font-medium"
                onClick={() => {
                  setPrice(baseline.price);
                  setDownPct(baseline.downPct);
                  setRate(baseline.rate);
                }}
              >
                Restore
              </button>
            )}
            <button
              type="button"
              className="link min-h-11 cursor-pointer font-medium"
              onClick={() => setBaseline(baseline ? null : { monthly, price, downPct, rate })}
            >
              {baseline ? "Clear comparison" : "Compare payments"}
            </button>
          </div>
        </div>
        <div className="mt-3 flex h-2 gap-px" aria-hidden="true">
          {parts.map((p) => (
            <span
              key={p.label}
              className={`${p.fill} transition-[width]`}
              style={{ width: `${(p.value / r.total) * 100}%` }}
            />
          ))}
        </div>
        <dl className="mt-4 grid gap-x-6 sm:grid-cols-2 lg:max-xl:grid-cols-1">
          {parts.map((p) => (
            <div key={p.label} className="flex items-center justify-between gap-3 py-1">
              <dt className="flex items-center gap-2 text-ink-dim">
                <span className={`${p.fill} size-2 shrink-0`} aria-hidden="true" />
                {p.label}
              </dt>
              <dd className="num">{usd(p.value)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="border-t border-line px-5 pt-5 pb-3 sm:px-8">
        <Slider
          label="Home price"
          shown={usd(price)}
          value={price}
          min={100_000}
          max={1_000_000}
          step={5_000}
          onChange={setPrice}
        />
        <Slider
          label="Down payment"
          shown={`${downPct}%`}
          detail={usd(down)}
          value={downPct}
          min={3}
          max={50}
          step={1}
          onChange={setDownPct}
        />
        <Slider
          label="Interest rate"
          shown={`${rate.toFixed(3)}%`}
          value={rate}
          min={3}
          max={10}
          step={0.125}
          onChange={setRate}
        />
      </div>

      <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-line p-5 sm:px-8 sm:py-6">
        <p className="max-w-[20rem] text-sm text-ink-dim">
          An estimate for a {DEFAULTS.termYears}-year conventional loan. It is not a rate quote or a
          commitment to lend.
        </p>
        <Link href={href} className="btn btn-primary">
          Full breakdown
          <Arrow />
        </Link>
      </div>
    </div>
  );
}

function Slider({
  label,
  shown,
  detail,
  ...range
}: {
  label: string;
  shown: string;
  /** the same amount said another way, beside the value */
  detail?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
}) {
  const id = useId();
  return (
    <div className="pb-1">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id}>{label}</label>
        <span className="num">
          {detail ? <span className="mr-3 text-ink-dim">{detail}</span> : null}
          {shown}
        </span>
      </div>
      <Range id={id} valueText={detail ? `${shown}, ${detail}` : shown} {...range} />
    </div>
  );
}
