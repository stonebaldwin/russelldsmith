/**
 * Frontmatter <-> MDX (de)serialization for the CMS, matching the exact format
 * the migrated posts use (double-quoted scalars, single-line string arrays).
 *
 * We hand-roll this (no gray-matter/js-yaml at runtime) to keep diffs identical
 * to the existing files and to stay dependency-light on the Worker.
 *
 * A field this file does not know about is never dropped: its source text is
 * carried through in `extra` and written back unchanged after the known fields.
 */
export interface PostFrontmatter {
  title: string;
  slug: string;
  description: string;
  date: string; // YYYY-MM-DD
  updated?: string;
  reviewed?: string; // a person checked the facts on this date; never set by a save
  reviewBy?: string;
  categories: string[];
  tags: string[];
  keyTakeaways?: string[];
  sources?: string[]; // "Label | https://… | YYYY-MM-DD"
  supersededBy?: string;
  hero?: string;
  heroAlt?: string;
  canonical: string;
  source_url?: string;
  recovered?: boolean;
  draft?: boolean;
  /** Unknown fields as written in the file, keyed by field name. */
  extra?: Record<string, string>;
}

type KnownField = Exclude<keyof PostFrontmatter, "extra">;

const FIELD_ORDER: KnownField[] = [
  "title",
  "slug",
  "description",
  "date",
  "updated",
  "reviewed",
  "reviewBy",
  "categories",
  "tags",
  "keyTakeaways",
  "sources",
  "supersededBy",
  "hero",
  "heroAlt",
  "canonical",
  "source_url",
  "recovered",
  "draft",
];
const KNOWN = new Set<string>(FIELD_ORDER);

export interface ParsedPost {
  frontmatter: Record<string, unknown>;
  /** Source text of each field that is not in FIELD_ORDER. */
  extra: Record<string, string>;
  body: string;
}

export function parseMdx(raw: string): ParsedPost {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { frontmatter: {}, extra: {}, body: raw };
  const body = raw.slice(m[0].length);

  // A field is a top-level "key:" line plus any indented or "- item" lines under it.
  const fields: { key: string; lines: string[] }[] = [];
  for (const line of m[1].split(/\r?\n/)) {
    const top = /^([A-Za-z_][\w-]*):/.exec(line);
    if (top) fields.push({ key: top[1], lines: [line] });
    else if (/^(\s+\S|- )/.test(line)) fields.at(-1)?.lines.push(line);
  }

  const frontmatter: Record<string, unknown> = {};
  const extra: Record<string, string> = {};
  for (const { key, lines } of fields) {
    if (!KNOWN.has(key)) {
      extra[key] = lines.join("\n");
      continue;
    }
    const value = lines[0].slice(key.length + 1).trim();
    const items = lines.slice(1).map((l) => /^\s*-\s+(.*)$/.exec(l)?.[1].trim());
    frontmatter[key] =
      value === "" && items.length && items.every((i) => i !== undefined)
        ? items.map((i) => unquote(i!))
        : parseValue(value);
  }
  return { frontmatter, extra, body };
}

function parseValue(v: string): unknown {
  if (v === "") return "";
  if (v === "true") return true;
  if (v === "false") return false;
  if (v.startsWith("[") && v.endsWith("]")) {
    // Our own arrays are valid JSON. Splitting on commas is only a fallback for
    // hand-written lists, because it breaks any item that contains a comma.
    try {
      const parsed: unknown = JSON.parse(v);
      if (Array.isArray(parsed)) return parsed.map(String);
    } catch {}
    const inner = v.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(",").map((s) => unquote(s.trim()));
  }
  return unquote(v);
}
function unquote(s: string): string {
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1).replace(/\\(["\\])/g, "$1");
  }
  return s;
}

function quote(s: string): string {
  const oneLine = String(s).replace(/\s*\r?\n\s*/g, " ");
  return `"${oneLine.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

/** Lists the public site can do without; an empty one is left out of the file. */
const OPTIONAL_LISTS = new Set<KnownField>(["keyTakeaways", "sources"]);

export function serializeMdx(fm: PostFrontmatter, body: string): string {
  const lines: string[] = ["---"];
  for (const key of FIELD_ORDER) {
    const val = fm[key];
    if (val === undefined || val === null) continue;
    if (Array.isArray(val)) {
      if (!val.length && OPTIONAL_LISTS.has(key)) continue;
      // always emit categories/tags (even if empty) to keep a stable shape
      lines.push(`${key}: [${val.map((x) => quote(x)).join(", ")}]`);
    } else if (typeof val === "boolean") {
      if (val) lines.push(`${key}: ${val}`); // omit falsey flags
    } else if (val !== "") {
      lines.push(`${key}: ${quote(val)}`);
    }
  }
  for (const [key, text] of Object.entries(fm.extra ?? {})) {
    const intact = !KNOWN.has(key) && text.startsWith(`${key}:`) && !/^---/m.test(text);
    if (intact) lines.push(text);
  }
  lines.push("---", "");
  const cleanBody = body.replace(/^\s+/, "").replace(/\s+$/, "");
  return lines.join("\n") + "\n" + cleanBody + "\n";
}

/** Slugs are SEO-load-bearing (join key for 301s). Enforce the safe charset. */
export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

export const CANONICAL_BASE = "https://russelldsmith.com";
export function canonicalFor(slug: string): string {
  return `${CANONICAL_BASE}/blog/${slug}/`;
}
