import Link from "next/link";
import { CALCULATORS, calculatorPath, getCalculators } from "@/lib/calculators";

const TITLE_LINK =
  "font-serif text-xl leading-snug font-semibold text-accent-2 underline decoration-1 underline-offset-4 hover:text-accent-deep hover:decoration-2";

/** Every calculator by the question it answers, minus the one already on the page. */
export function CalculatorList({ exclude }: { exclude?: string }) {
  const list = exclude ? CALCULATORS.filter((c) => c.slug !== exclude) : CALCULATORS;
  return (
    <ul className="grid gap-x-16 border-b border-line md:grid-cols-2">
      {list.map((c) => (
        <li key={c.slug} className="border-t border-line py-4">
          <Link href={calculatorPath(c.slug)} className={TITLE_LINK}>
            {c.answers}
          </Link>
          <p className="mt-1 text-base text-muted">{c.title}</p>
        </li>
      ))}
    </ul>
  );
}

/**
 * The calculators that belong with a loan landing page (e.g. the DSCR
 * calculator on the investor page), beside its introduction.
 */
export function CalculatorLinks({ slugs, className }: { slugs: string[]; className?: string }) {
  const list = getCalculators(slugs);
  if (!list.length) return null;
  return (
    <div className={className}>
      <h2 className="text-lg font-semibold text-accent-deep">Run the numbers</h2>
      <ul className="mt-2 border-b border-line">
        {list.map((c) => (
          <li key={c.slug} className="border-t border-line py-3">
            <Link href={calculatorPath(c.slug)} className="link text-lg font-medium">
              {c.answers}
            </Link>
          </li>
        ))}
        <li className="border-t border-line py-3">
          <Link href="/mortgage-calculators/" className="link text-lg">
            All calculators
          </Link>
        </li>
      </ul>
    </div>
  );
}
