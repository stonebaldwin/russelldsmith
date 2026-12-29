export interface TableExcerpt {
  caption: string;
  head: string[];
  rows: string[][];
}

/**
 * The first markdown table in a post as plain text, for the homepage's look
 * inside the lead guide. Reading it from the post keeps the two in step.
 */
export function firstTable(markdown: string): TableExcerpt | null {
  const lines = markdown.split("\n");
  const rule = lines.findIndex((l) => /^\|(\s*:?-+:?\s*\|)+\s*$/.test(l.trim()));
  if (rule < 1) return null;

  const cells = (line: string) =>
    line
      .trim()
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((c) => c.replace(/<[^>]+>|\*\*/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").trim());

  const rows: string[][] = [];
  for (let i = rule + 1; lines[i]?.trim().startsWith("|"); i++) rows.push(cells(lines[i]));

  // A bold line just above the table is its caption (see lib/rehype-tables.ts).
  const above = lines.slice(0, rule - 1).findLast((l) => l.trim());
  const caption = /^\*\*(.+)\*\*$/.exec(above?.trim() ?? "")?.[1] ?? "";
  return { caption, head: cells(lines[rule - 1]), rows };
}
