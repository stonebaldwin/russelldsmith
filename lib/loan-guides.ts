import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { getPostsBySlugs, parseSource, type Post, type Source } from "./content";

/**
 * The guides on the loan pages (/va-loans/, /fha-loans/ and so on). Each one is a
 * Markdown file in `content/loans/{slug}.md`. Read at BUILD time only, like the posts.
 *
 * Every limit, fee, ratio and rule in them comes from an agency page in `sources`.
 * Change a figure and its source date together, and check them all each January.
 */
export interface LoanFact {
  label: string;
  value: string;
  note: string;
}

export interface LoanGuide {
  /** Date the figures and rules were last checked against the sources. */
  checked: string;
  facts: LoanFact[];
  /** Hand-picked blog guides, in order. */
  posts: Post[];
  sources: Source[];
  body: string;
}

const LOANS_DIR = path.join(process.cwd(), "content", "loans");

export function getLoanGuide(slug: string): LoanGuide | null {
  const file = path.join(LOANS_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));

  const facts = (data.facts as string[]).map((raw) => {
    const [label, value, note] = raw.split("|").map((s) => s.trim());
    if (!label || !value || !note) throw new Error(`${file}: a fact is not "Label | Value | Note": ${raw}`);
    return { label, value, note };
  });
  const sources = (data.sources as string[]).map(parseSource).filter((s): s is Source => s !== null);
  if (!data.checked || !sources.length) throw new Error(`${file}: needs "checked" and "sources"`);

  return {
    checked: String(data.checked),
    facts,
    posts: getPostsBySlugs((data.guides as string[]) ?? []),
    sources,
    body: content.trim(),
  };
}
