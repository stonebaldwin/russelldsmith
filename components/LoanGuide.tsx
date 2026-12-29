import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";
import type { LoanGuide as Guide } from "@/lib/loan-guides";
import { extractToc } from "@/lib/toc";
import { AuthorBox } from "./AuthorBox";
import { Sources } from "./ArticleNotes";
import { MarkdownBody } from "./MarkdownBody";
import { MobileTableOfContents, TableOfContents } from "./TableOfContents";

/**
 * The guide on a loan page: four facts on hairlines, then the text on the same
 * columns as a blog article, then the agency pages it rests on.
 */
export function LoanGuide({ guide }: { guide: Guide }) {
  const toc = extractToc(guide.body);
  return (
    <article className="loan-guide">
      <dl className="grid grid-cols-2 gap-x-6 border-b border-line lg:grid-cols-4">
        {guide.facts.map((f, i) => (
          <div
            key={f.label}
            className={cn(
              "flex flex-col border-line py-5 pr-3 max-lg:even:pr-0 lg:py-6 lg:last:pr-0",
              i % 2 ? "-ml-6 border-l pl-6" : i ? "lg:-ml-6 lg:border-l lg:pl-6" : null,
              i > 1 && "max-lg:border-t",
            )}
          >
            <dt className="text-sm text-ink-dim">{f.label}</dt>
            <dd className="h-section is-small mt-1 text-pretty tabular-nums">{f.value}</dd>
            <dd className="mt-2 text-sm text-ink-dim">{f.note}</dd>
          </div>
        ))}
      </dl>
      <MobileTableOfContents items={toc} />

      <div className="cols mt-8 lg:mt-10">
        <aside className="hidden lg:block">
          <div className="sticky top-24 -ml-1 max-h-[calc(100dvh-7rem)] overflow-y-auto pr-4 pb-4 pl-1">
            <TableOfContents items={toc} />
          </div>
        </aside>
        <div className="mx-auto w-full max-w-[35rem] min-w-0 lg:col-span-2 lg:mx-0 lg:max-w-none">
          <p className="mb-8 text-sm text-ink-dim">
            Figures and rules checked{" "}
            <time dateTime={guide.checked}>{formatDate(guide.checked)}</time> against the{" "}
            <a href="#sources-h" className="link">
              sources below
            </a>
          </p>
          <MarkdownBody markdown={guide.body} />
          <div className="mt-16 max-w-[40rem] space-y-12 lg:mt-20">
            <Sources items={guide.sources} />
            <AuthorBox />
          </div>
        </div>
      </div>
    </article>
  );
}
