import type { Element, ElementContent, Root, RootContent } from "hast";

/**
 * Makes every table in a post accessible and scrollable:
 *
 * - wraps it in a focusable region, so a wide table scrolls inside its own box
 * - turns a bold-only paragraph directly above it into the <caption>
 * - gives column headers scope="col", and row labels scope="row" when the table
 *   has a header row
 * - marks amounts, percentages and counts, so they line up in the figure face
 * - drops the fixed widths and heights left over from WordPress
 *
 * Tables with no header row are styled but not guessed at. Fix those in the post.
 */
export function rehypeTables() {
  return (tree: Root) => walk(tree, { heading: "" });
}

type Parent = Root | Element;

/** "$1,000", "2.15%", "640", "$50 – $175": a cell that holds a figure and no words. */
const FIGURE = /^[$+<>≤≥~−-]*\d[\d,.]*%?\+?(\s*[–-]\s*\$?\d[\d,.]*%?)?$/;

function walk(parent: Parent, seen: { heading: string }) {
  const children = parent.children as (RootContent | ElementContent)[];
  for (let i = 0; i < children.length; i++) {
    const node = children[i];
    if (node.type !== "element") continue;
    if (/^h[1-6]$/.test(node.tagName)) seen.heading = textOf(node);
    if (node.tagName !== "table") {
      walk(node, seen);
      continue;
    }

    const caption = takeCaption(children, i);
    if (caption) {
      i = children.indexOf(node);
      node.children.unshift(caption);
    }
    labelCells(node);
    children[i] = {
      type: "element",
      tagName: "div",
      properties: {
        className: ["table-scroll"],
        role: "region",
        tabIndex: 0,
        ariaLabel: (caption && textOf(caption)) || seen.heading || "Table",
      },
      children: [node],
    };
  }
}

/** Removes and returns `<p><strong>…</strong></p>` just before the table, as a caption. */
function takeCaption(children: (RootContent | ElementContent)[], tableAt: number): Element | null {
  let at = tableAt - 1;
  while (at >= 0 && isBlank(children[at])) at--;
  const p = children[at];
  if (p?.type !== "element" || p.tagName !== "p") return null;
  const inner = p.children.filter((c) => !isBlank(c));
  const only = inner[0];
  if (inner.length !== 1 || only.type !== "element" || only.tagName !== "strong") return null;
  children.splice(at, 1);
  // The inner span stays put while a wide table scrolls (see .data-table caption).
  const label: Element = { type: "element", tagName: "span", properties: {}, children: only.children };
  return { type: "element", tagName: "caption", properties: {}, children: [label] };
}

function labelCells(table: Element) {
  const rows: { row: Element; head: boolean }[] = [];
  const collect = (el: Element, head: boolean) => {
    for (const c of el.children) {
      if (c.type !== "element") continue;
      c.properties = keep(c);
      if (c.tagName === "tr") rows.push({ row: c, head });
      else collect(c, c.tagName === "thead");
    }
  };
  table.properties = keep(table);
  collect(table, false);

  const hasHead = rows.some((r) => r.head);
  let cols = 0;
  for (const { row, head } of rows) {
    const cells = row.children.filter(
      (c): c is Element => c.type === "element" && (c.tagName === "td" || c.tagName === "th"),
    );
    cols = Math.max(cols, cells.length);
    cells.forEach((cell, i) => {
      cell.properties = keep(cell);
      if (head && cell.tagName === "th") cell.properties.scope = "col";
      if (!head && hasHead && i === 0 && textOf(cell).trim()) {
        cell.tagName = "th";
        cell.properties.scope = "row";
      } else if (!head && FIGURE.test(textOf(cell).trim())) {
        cell.properties.className = ["is-figure"];
      }
    });
  }
  table.properties.className = ["data-table"];
  table.properties.dataCols = String(cols);
}

/** Only what affects meaning survives: spans, scope and column alignment. */
function keep(el: Element): Element["properties"] {
  const { colSpan, rowSpan, scope, align } = el.properties;
  return Object.fromEntries(
    Object.entries({ colSpan, rowSpan, scope, align }).filter(([, v]) => v !== undefined),
  );
}

const isBlank = (n: RootContent | ElementContent) => n.type === "text" && !n.value.trim();

function textOf(n: Element | ElementContent): string {
  if (n.type === "text") return n.value;
  return n.type === "element" ? n.children.map(textOf).join("") : "";
}
