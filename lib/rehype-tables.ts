import type { Element, ElementContent, Root, RootContent } from "hast";

/**
 * Makes every table in a post accessible and scrollable:
 *
 * - wraps it in a focusable region, so a wide table scrolls inside its own box
 * - turns a bold-only paragraph directly above it, or a title in a first row of its
 *   own, into the <caption>
 * - moves a first row that names the columns into <thead>, when the migrated HTML
 *   has no header cells at all
 * - gives column headers scope="col" and row labels scope="row"
 * - marks amounts, percentages and counts, so they line up in the figure face
 * - drops rows and columns with nothing in them, and the fixed widths and heights
 *   left over from WordPress
 *
 * A list of names and amounts has no header row, and none is made up for it. Its
 * first column labels the rows instead.
 */
export function rehypeTables() {
  return (tree: Root) => walk(tree, { heading: "" });
}

type Parent = Root | Element;
type Node = RootContent | ElementContent;

/** "$1,000", "2.15%", ".80", "< $625,500", "$50 – $175": a cell that holds a figure and no words. */
const FIGURE = /^[$+<>≤≥~−-]*\s*\$?\.?\d[\d,.]*%?\+?(\s*[–-]\s*\$?\d[\d,.]*%?)?$/;

function walk(parent: Parent, seen: { heading: string }) {
  const children = parent.children as Node[];
  for (let i = 0; i < children.length; i++) {
    const node = children[i];
    if (node.type !== "element") continue;
    if (/^h[1-6]$/.test(node.tagName)) seen.heading = textOf(node);
    if (node.tagName !== "table") {
      walk(node, seen);
      continue;
    }

    joinHeadingTable(children, i);
    const title = addStructure(node);
    if (!rowsOf(node).length) {
      children.splice(i--, 1);
      continue;
    }
    const caption = title ?? takeCaption(children, i);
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

/** Removes and returns `<p><strong>…</strong></p>` just before the table, as a caption. A link is not one. */
function takeCaption(children: Node[], tableAt: number): Element | null {
  let at = tableAt - 1;
  while (at >= 0 && isBlank(children[at])) at--;
  const p = children[at];
  if (p?.type !== "element" || p.tagName !== "p") return null;
  const only = onlyChild(p);
  if (only?.type !== "element" || only.tagName !== "strong" || has(only, "a")) return null;
  children.splice(at, 1);
  return captionOf(only.children);
}

/** The inner span stays put while a wide table scrolls (see .data-table caption). */
function captionOf(label: ElementContent[]): Element {
  const span: Element = { type: "element", tagName: "span", properties: {}, children: label };
  return { type: "element", tagName: "caption", properties: {}, children: [span] };
}

/** One table holds the headings and the next one holds the figures: make them one table. */
function joinHeadingTable(children: Node[], at: number) {
  const table = children[at] as Element;
  let next = at + 1;
  while (next < children.length && isBlank(children[next])) next++;
  const after = children[next];
  if (after?.type !== "element" || after.tagName !== "table") return;
  const [heads, figures] = [rowsOf(table), rowsOf(after)];
  if (heads.length !== 1 || !figures.length || hasHeaderCells(table) || hasHeaderCells(after)) return;
  if (!namesColumns(heads[0], figures)) return;
  table.children = [group("tbody", [heads[0], ...figures])];
  children.splice(next, 1);
}

/**
 * Works out the header row of a table that has no header cells. Returns the
 * table's title when it sat in a first row of its own.
 */
function addStructure(table: Element): Element | null {
  if (hasHeaderCells(table)) return null;
  let rows = rowsOf(table).filter((r) => cellsOf(r).some((c) => !isEmpty(c)));
  let caption: Element | null = null;
  if (rows.length > 1 && cellsOf(rows[0]).length === 1 && cellsOf(rows[1]).length > 1) {
    caption = captionOf(unbold(cellsOf(rows[0])[0]));
    rows = rows.slice(1);
  }
  dropEmptyColumns(rows);

  const [first, ...rest] = rows;
  if (first && namesColumns(first, rest)) {
    for (const cell of cellsOf(first)) {
      cell.tagName = "th";
      cell.children = unbold(cell);
    }
    table.children = [group("thead", [first]), group("tbody", rest)];
  } else {
    table.children = rows.length ? [group("tbody", rows)] : [];
  }
  return caption;
}

/**
 * A first row names the columns when every label in it is bold, when each one trails
 * off ("If the borrower…"), or when it has words above a column of figures.
 */
function namesColumns(first: Element, rest: Element[]): boolean {
  if (!rest.length) return false;
  const labels = cellsOf(first).filter((c) => !isEmpty(c));
  if (labels.length < 2) return false;
  if (labels.every((c) => onlyBold(c)) && !rest.every((r) => cellsOf(r).every(onlyBold))) return true;
  if (labels.every((c) => /…$/.test(trimmed(c)))) return true;
  return cellsOf(first).some((label, i) => {
    if (i === 0 || !/[a-z]/i.test(textOf(label))) return false;
    const below = rest.map((r) => cellsOf(r)[i]).filter((c) => c && !isEmpty(c));
    const figures = below.filter((c) => FIGURE.test(trimmed(c)));
    return below.length > 0 && figures.length * 2 > below.length;
  });
}

function dropEmptyColumns(rows: Element[]) {
  if (rows.some((r) => cellsOf(r).some((c) => c.properties.colSpan || c.properties.rowSpan))) return;
  const width = Math.max(0, ...rows.map((r) => cellsOf(r).length));
  for (let col = width - 1; col >= 0; col--) {
    const column = rows.map((r) => cellsOf(r)[col]).filter(Boolean);
    if (!column.every(isEmpty)) continue;
    for (const row of rows) row.children = row.children.filter((c) => !column.includes(c as Element));
  }
}

function labelCells(table: Element) {
  const rows: { row: Element; head: boolean }[] = [];
  const collect = (el: Element, head: boolean) => {
    for (const c of el.children) {
      if (c.type !== "element" || c.tagName === "caption") continue;
      c.properties = keep(c);
      if (c.tagName === "tr") rows.push({ row: c, head });
      else collect(c, c.tagName === "thead");
    }
  };
  table.properties = keep(table);
  collect(table, false);

  const hasHead = rows.some((r) => r.head);
  // With no header row, the first column can only label the rows if it holds words.
  const labelled = hasHead || rows.every(({ row }) => /[a-z]/i.test(textOf(cellsOf(row)[0])));
  let cols = 0;
  for (const { row, head } of rows) {
    const cells = cellsOf(row);
    cols = Math.max(cols, cells.length);
    cells.forEach((cell, i) => {
      cell.properties = keep(cell);
      if (head && cell.tagName === "th") cell.properties.scope = "col";
      if (!head && labelled && i === 0 && cells.length > 1 && trimmed(cell)) {
        cell.tagName = "th";
        cell.properties.scope = "row";
      } else if (!head && FIGURE.test(trimmed(cell))) {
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

const group = (tagName: "thead" | "tbody", children: Element[]): Element => ({
  type: "element",
  tagName,
  properties: {},
  children,
});

function rowsOf(el: Element): Element[] {
  return el.children.flatMap((c) =>
    c.type !== "element" ? [] : c.tagName === "tr" ? [c] : c.tagName === "table" ? [] : rowsOf(c),
  );
}

const cellsOf = (row: Element) =>
  row.children.filter(
    (c): c is Element => c.type === "element" && (c.tagName === "td" || c.tagName === "th"),
  );

const hasHeaderCells = (table: Element) =>
  rowsOf(table).some((r) => cellsOf(r).some((c) => c.tagName === "th"));

const isBlank = (n: Node) => n.type === "text" && !n.value.trim();

/** The one thing in an element, aside from whitespace and empty tags. */
function onlyChild(el: Element): ElementContent | null {
  const inner = el.children.filter((c) => (c.type === "element" ? !isEmpty(c) : !isBlank(c)));
  return inner.length === 1 ? inner[0] : null;
}

/** The cell's bold element, when all of its text is inside one. */
function onlyBold(cell: Element): Element | null {
  let at: ElementContent | null = onlyChild(cell);
  while (at?.type === "element" && at.tagName !== "strong" && at.tagName !== "b") at = onlyChild(at);
  return at?.type === "element" ? at : null;
}

const unbold = (cell: Element) => onlyBold(cell)?.children ?? cell.children;

const isEmpty = (cell: Element) => !trimmed(cell) && !has(cell, "img");

const has = (el: Element, tagName: string): boolean =>
  el.children.some((c) => c.type === "element" && (c.tagName === tagName || has(c, tagName)));

const trimmed = (n: Element) => textOf(n).trim();

function textOf(n: Element | ElementContent | undefined): string {
  if (!n) return "";
  if (n.type === "text") return n.value;
  return n.type === "element" ? n.children.map(textOf).join("") : "";
}
