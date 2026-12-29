import type { Element, ElementContent, Root } from "hast";
import { COLLAPSED_TABLES, type CollapsedTable } from "./collapsed-tables";

/**
 * Puts the tables in lib/collapsed-tables.ts back into rows and cells. Each one is
 * looked for inside a paragraph as its cells run together, with any spacing between
 * them. The words before and after it stay as paragraphs of their own. When nothing
 * matches, the paragraph is left alone.
 */
export function rehypeCollapsedTables() {
  return (tree: Root) => walk(tree);
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");

const TABLES = COLLAPSED_TABLES.map((table) => ({
  table,
  run: new RegExp(table.rows.flat().filter(Boolean).map(escape).join("\\s*")),
}));

function walk(parent: Root | Element) {
  const children = parent.children as ElementContent[];
  for (let i = 0; i < children.length; i++) {
    const node = children[i];
    if (node.type !== "element") continue;
    if (node.tagName !== "p") {
      walk(node);
      continue;
    }
    const parts = split(node);
    if (!parts) continue;
    children.splice(i, 1, ...parts);
    // The table is done; what follows it may hold another one.
    i += parts.findIndex((p) => p.type === "element" && p.tagName === "table");
  }
}

function split(p: Element): ElementContent[] | null {
  for (let at = 0; at < p.children.length; at++) {
    const text = p.children[at];
    if (text.type !== "text") continue;
    for (const { table, run } of TABLES) {
      const found = run.exec(text.value);
      if (!found) continue;
      const before = text.value.slice(0, found.index).trimEnd();
      const after = text.value.slice(found.index + found[0].length).trimStart();
      return [
        ...paragraph(p, [...p.children.slice(0, at), { type: "text", value: before }]),
        build(table),
        ...paragraph(p, [{ type: "text", value: after }, ...p.children.slice(at + 1)]),
      ];
    }
  }
  return null;
}

/** The rest of the paragraph on one side of the table, or nothing if that side is empty. */
function paragraph(p: Element, children: ElementContent[]): Element[] {
  const kept = children.filter((c) => c.type !== "text" || c.value);
  return kept.some((c) => c.type !== "text" || c.value.trim()) ? [{ ...p, children: kept }] : [];
}

const el = (tagName: string, children: ElementContent[]): Element => ({
  type: "element",
  tagName,
  properties: {},
  children,
});

function build({ head, rows }: CollapsedTable): Element {
  const row = (cells: string[], tag: "th" | "td") =>
    el("tr", cells.map((value) => el(tag, value ? [{ type: "text", value }] : [])));
  const body = head ? rows.slice(1) : rows;
  return el("table", [
    ...(head ? [el("thead", [row(rows[0], "th")])] : []),
    el("tbody", body.map((r) => row(r, "td"))),
  ]);
}
