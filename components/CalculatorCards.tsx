import Link from "next/link";
import {
  CALCULATORS,
  CALCULATORS_ROOT,
  calculatorPath,
  getCalculators,
  type Calculator,
} from "@/lib/calculators";
import { cn } from "@/lib/cn";
import { Arrow } from "./Arrow";
import { SectionHead } from "./SectionHead";

/** Each calculator by the question it answers, then its short name. */
export function CalculatorRows({
  list,
  className,
  rowClassName,
}: {
  list: Calculator[];
  className?: string;
  rowClassName?: string;
}) {
  return (
    <ul className={cn("rows", className)}>
      {list.map((c) => (
        <li key={c.slug}>
          <Link href={calculatorPath(c.slug)} className={cn("row calc-row", rowClassName)}>
            <h3 className="h-sub">{c.answers}</h3>
            <p className="text-ink-dim">{c.nav}</p>
            <Arrow className="text-ink-dim" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export const allCalculators = (
  <Link href={`${CALCULATORS_ROOT}/`} className="btn btn-key">
    All calculators
    <Arrow />
  </Link>
);

/** Every calculator by the question it answers. */
export function CalculatorSection({
  title,
  sub,
  exclude,
  showAll = false,
}: {
  title: string;
  sub?: string;
  /** the one already on the page */
  exclude?: string;
  showAll?: boolean;
}) {
  return (
    <section>
      <SectionHead title={title} sub={sub} action={showAll ? allCalculators : null} />
      <CalculatorRows list={CALCULATORS.filter((c) => c.slug !== exclude)} />
    </section>
  );
}

/**
 * The calculators that belong with a loan landing page (e.g. the DSCR
 * calculator on the investor page).
 */
export function CalculatorLinks({ slugs }: { slugs: string[] }) {
  const list = getCalculators(slugs);
  if (!list.length) return null;
  return (
    <section>
      <SectionHead title="Run the numbers" action={allCalculators} />
      <CalculatorRows list={list} />
    </section>
  );
}
