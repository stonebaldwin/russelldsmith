import { cn } from "@/lib/cn";
import { FIGURES_CHECKED, FIGURES_YEAR, PROGRAM_FIGURES } from "@/lib/program-figures";
import { formatDate } from "@/lib/format";
import { Arrow } from "./Arrow";
import { SectionHead } from "./SectionHead";

/** "$855,400" and "2.15%": the unit steps back so the number reads first. */
function Figure({ value }: { value: string }) {
  const [, before, number, after] = /^(\$?)([\d.,]+)(%?)$/.exec(value) ?? ["", "", value, ""];
  return (
    <>
      {before ? <span className="text-ink-dim">{before}</span> : null}
      {number}
      {after ? <span className="text-ink-dim">{after}</span> : null}
    </>
  );
}

/**
 * The homepage's current limits and fees, on a dark band: two dollar limits
 * large, then four fees. Each tile opens the agency page the figure came from.
 */
export function ProgramFigures() {
  return (
    <section aria-labelledby="figures-h" className="on-dark border-t border-line bg-ground">
      <div className="wrap pt-16 lg:pt-24">
        <SectionHead
          id="figures-h"
          title={`${FIGURES_YEAR} loan limits and fees`}
          sub="Each figure links to the agency that sets it"
          action={
            <p>
              Checked <time dateTime={FIGURES_CHECKED}>{formatDate(FIGURES_CHECKED)}</time>
            </p>
          }
        />
        <dl className="figures">
          {PROGRAM_FIGURES.map((f) => {
            const large = f.value.startsWith("$");
            // "USDA guarantee fee, yearly": the name, then which one on its own line.
            const [name, which] = f.label.split(", ");
            return (
              <div key={f.id} className={cn("tile", large && "is-large")}>
                <dt className="h-sub pr-14 text-pretty">
                  {name}
                  <span className="sr-only">,</span>{" "}
                  <span className="block font-normal text-ink-dim first-letter:uppercase">{which}</span>
                </dt>
                <dd className="num figure">
                  <Figure value={f.value} />
                </dd>
                <dd className="text-sm text-pretty text-ink-dim">{f.note}</dd>
                <dd className="absolute top-5 right-0 sm:top-6 sm:right-6 lg:max-xl:right-3">
                  <a
                    href={f.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cell-link inline-flex items-center gap-1 text-link"
                  >
                    <span className="sr-only">{f.label}, set by </span>
                    {f.source.name}
                    <Arrow out />
                  </a>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
