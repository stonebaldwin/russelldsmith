import Link from "next/link";
import {
  CALCULATORS,
  CALCULATORS_ROOT,
  calculatorPath,
  getCalculators,
  type Calculator,
} from "@/lib/calculators";
import { SectionHead } from "./SectionHead";

function CalculatorRows({ list }: { list: Calculator[] }) {
  return (
    <ul className="rows">
      {list.map((c) => (
        <li key={c.slug}>
          <Link
            href={calculatorPath(c.slug)}
            className="row grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-4"
          >
            <h3 className="h-sub sm:col-span-3">{c.answers}</h3>
            <p className="text-ink-dim max-sm:text-right">{c.nav}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const allCalculators = (
  <Link href={`${CALCULATORS_ROOT}/`} className="btn btn-key">
    All calculators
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
