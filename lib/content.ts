import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Build-time content layer. Reads migrated posts from `content/blog/*.mdx`.
 *
 * IMPORTANT: every function here runs at BUILD time (static generation), never
 * on the Cloudflare Worker at request time — all blog routes are statically
 * pre-rendered via generateStaticParams. Keep it filesystem-based and simple.
 */

export const SITE_URL = "https://russelldsmith.com";
const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const TAXONOMY_FILE = path.join(process.cwd(), "content", "taxonomy.json");

export interface PostFrontmatter {
  title: string;
  slug: string;
  description: string;
  date: string; // ISO date (YYYY-MM-DD)
  updated?: string;
  categories: string[]; // category slugs
  tags: string[]; // tag slugs
  hero?: string; // site-relative, e.g. /images/blog/{slug}/hero.jpg
  heroAlt?: string;
  canonical: string;
  source_url?: string;
  recovered?: boolean; // rebuilt from the Wayback Machine
  draft?: boolean;
  /** Date a person last read the whole post and checked its facts. Not an edit date. */
  reviewed?: string;
  /** Date the next review is due. */
  reviewBy?: string;
  /** Three to five full sentences, shown above the body of a reviewed post. */
  keyTakeaways?: string[];
  /** "Label | https://… | YYYY-MM-DD" per source; the date is when it was checked. */
  sources?: string[];
  /** Path of the page that replaces this one, e.g. /blog/va-appraisal-fees/. */
  supersededBy?: string;
}

export interface Source {
  label: string;
  url: string;
  checked?: string;
}

export interface Post extends Omit<PostFrontmatter, "sources"> {
  keyTakeaways: string[];
  sources: Source[];
  /** Written before 2022 and never reviewed: the page opens with an age notice. */
  archived: boolean;
  body: string; // MDX source (frontmatter stripped)
  readingTimeMinutes: number;
  url: string; // /blog/{slug}/
}

export interface Term {
  slug: string;
  name: string;
  count: number;
}

/** Unreviewed posts dated before this carry the archive notice. */
const ARCHIVE_BEFORE = "2022-01-01";

interface Taxonomy {
  categories: Record<string, string>; // slug -> display name
  tags: Record<string, string>;
}

let _taxonomy: Taxonomy | null = null;
function taxonomy(): Taxonomy {
  if (_taxonomy) return _taxonomy;
  try {
    _taxonomy = JSON.parse(fs.readFileSync(TAXONOMY_FILE, "utf8")) as Taxonomy;
  } catch {
    _taxonomy = { categories: {}, tags: {} };
  }
  return _taxonomy;
}

/**
 * What each category is called on the page, and its page title. The slugs come
 * from the old site and stay as they are, misspelling included.
 */
const CATEGORIES: Record<string, { label: string; title: string }> = {
  "1st-time-buyers": { label: "First-time buyers", title: "First-Time Home Buyer Guides" },
  condos: { label: "Condos", title: "Condo Loan Guides" },
  "constuction-to-perm": { label: "Construction loans", title: "Construction Loan Guides" },
  data: { label: "Market data", title: "Housing Market Data" },
  fha: { label: "FHA loans", title: "FHA Loan Guides" },
  "frequently-asked-questions": { label: "Common questions", title: "Common Mortgage Questions" },
  "general-info": { label: "General information", title: "General Mortgage Information" },
  "guest-blog-contribution": { label: "Guest posts", title: "Guest Posts" },
  interesting: { label: "Other reading", title: "Other Mortgage Reading" },
  jumbo: { label: "Jumbo loans", title: "Jumbo Loan Guides" },
  "local-resources-best-places-to-live-in-nc-and-sc-including-subdivisions-schools-things-to-do": {
    label: "Places to live in NC and SC",
    title: "Places to Live in NC and SC",
  },
  "market-updates": { label: "Market updates", title: "Mortgage Market Updates" },
  pmi: { label: "PMI", title: "PMI Guides" },
  products: { label: "Loan types", title: "Loan Type Guides" },
  "real-estate-professionals": {
    label: "For real estate agents",
    title: "Mortgage Guides for Real Estate Agents",
  },
  "recent-changes": { label: "Rule changes", title: "Mortgage Rule Changes" },
  regulation: { label: "Regulations", title: "Mortgage Regulations" },
  rehabrenovation: { label: "Renovation loans", title: "Renovation Loan Guides" },
  "reverse-mortgages-retirement-living": {
    label: "Reverse mortgages",
    title: "Reverse Mortgage Guides",
  },
  "success-stories": { label: "Success stories", title: "Mortgage Success Stories" },
  "team-news": { label: "News", title: "News" },
  tips: { label: "Tips", title: "Mortgage Tips" },
  training: { label: "Training", title: "Mortgage Training" },
  usda: { label: "USDA loans", title: "USDA Loan Guides" },
  "va-loans": { label: "VA loans", title: "VA Loan Guides" },
};

/** Human label for a category slug (falls back to a prettified slug). */
export function categoryLabel(slug: string): string {
  return CATEGORIES[slug]?.label ?? taxonomy().categories[slug] ?? prettifySlug(slug);
}
/** The <title> of a category page. */
export function categoryTitle(slug: string): string {
  return CATEGORIES[slug]?.title ?? `${categoryLabel(slug)} Guides`;
}
export function tagLabel(slug: string): string {
  return taxonomy().tags[slug] ?? prettifySlug(slug);
}

function prettifySlug(slug: string): string {
  return slug
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\b(Va|Fha|Usda|Sc|Nc|Pmi|Irrrl|Mcc|Ibr|Bah|Ets|Fsbo)\b/gi, (m) =>
      m.toUpperCase(),
    );
}

function readingTime(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`~\-|[\]()!]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** All post slugs (filenames without extension). Safe if the dir is missing. */
export function getPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

/** Some migrated descriptions still hold WordPress entities (&#8217;, &nbsp;). Decoded for
 *  lists and search; the posts and their metadata stay as migrated. */
export function plainText(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

export function getPostBySlug(slug: string): Post {
  const file = path.join(BLOG_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const fm = data as Partial<PostFrontmatter>;

  assert(fm.title, `Post "${slug}" is missing "title"`);
  assert(fm.date, `Post "${slug}" is missing "date"`);
  // Slug is load-bearing for SEO: the filename is the source of truth and must
  // match the frontmatter slug when present.
  const resolvedSlug = fm.slug ?? slug;
  assert(
    resolvedSlug === slug,
    `Post "${slug}": frontmatter slug "${fm.slug}" != filename. Slugs must never change.`,
  );

  const date = normalizeDate(fm.date);
  const reviewed = fm.reviewed ? normalizeDate(fm.reviewed) : undefined;

  return {
    title: fm.title!,
    slug,
    description: fm.description ?? "",
    date,
    updated: fm.updated ? normalizeDate(fm.updated) : undefined,
    categories: fm.categories ?? [],
    tags: fm.tags ?? [],
    hero: fm.hero,
    heroAlt: fm.heroAlt,
    canonical: fm.canonical ?? `${SITE_URL}/blog/${slug}/`,
    source_url: fm.source_url,
    recovered: fm.recovered ?? false,
    draft: fm.draft ?? false,
    reviewed,
    reviewBy: fm.reviewBy ? normalizeDate(fm.reviewBy) : undefined,
    keyTakeaways: fm.keyTakeaways ?? [],
    sources: (fm.sources ?? []).map(parseSource).filter((s): s is Source => s !== null),
    supersededBy: fm.supersededBy,
    archived: !reviewed && date < ARCHIVE_BEFORE,
    body: content,
    readingTimeMinutes: readingTime(content),
    url: `/blog/${slug}/`,
  };
}

function normalizeDate(d: string | Date): string {
  // Accept full ISO or YYYY-MM-DD; store as YYYY-MM-DD. YAML turns an unquoted
  // date into a Date object.
  return (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10);
}

/** "Label | https://… | YYYY-MM-DD" from the `sources` list. */
export function parseSource(raw: string): Source | null {
  const [label, url, checked] = String(raw)
    .split("|")
    .map((s) => s.trim());
  if (!label || !/^https:\/\//.test(url ?? "")) {
    console.warn(`[content] skipped a source that is not "Label | https://… | date": ${raw}`);
    return null;
  }
  return { label, url, checked: checked || undefined };
}

let _cache: Post[] | null = null;
/** All published posts, newest first. Cached for the build. */
export function getAllPosts({ includeDrafts = false } = {}): Post[] {
  if (!_cache) {
    _cache = getPostSlugs()
      .map((s) => {
        try {
          return getPostBySlug(s);
        } catch (err) {
          console.error(`[content] failed to load ${s}:`, err);
          return null;
        }
      })
      .filter((p): p is Post => p !== null);
  }
  const posts = includeDrafts ? _cache : _cache.filter((p) => !p.draft);
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPublishedSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}

function collectTerms(kind: "categories" | "tags"): Term[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const slug of post[kind]) counts.set(slug, (counts.get(slug) ?? 0) + 1);
  }
  const label = kind === "categories" ? categoryLabel : tagLabel;
  return [...counts.entries()]
    .map(([slug, count]) => ({ slug, name: label(slug), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getAllCategories(): Term[] {
  return collectTerms("categories");
}
export function getAllTags(): Term[] {
  return collectTerms("tags");
}

/** A title or address with an old year in it: "USDA Income Limits 2020". */
const YEAR_STAMP = /\b20(?:0\d|1\d|2[0-4])\b/;

/** 0: a person has checked it. 1: never checked. 2: never checked, and about one past year. */
function shelf(post: Post): number {
  if (post.reviewed) return 0;
  return YEAR_STAMP.test(`${post.title} ${post.slug.replace(/-/g, " ")}`) ? 2 : 1;
}

/**
 * Most useful first: guides that have been reviewed, then the rest newest first,
 * then the ones written about a single past year. With `onTopic`, the guides it
 * picks out lead their group.
 */
function mostUsefulFirst(posts: Post[], onTopic: (p: Post) => boolean = () => false): Post[] {
  return [...posts].sort(
    (a, b) =>
      shelf(a) - shelf(b) ||
      Number(onTopic(b)) - Number(onTopic(a)) ||
      (b.reviewed ?? "").localeCompare(a.reviewed ?? "") ||
      b.date.localeCompare(a.date),
  );
}

export function getPostsByCategory(slug: string): Post[] {
  return mostUsefulFirst(getAllPosts().filter((p) => p.categories.includes(slug)));
}

/**
 * Posts matching any of the given terms (in slug/title/tags/categories).
 * Used by landing pages to surface relevant guides. Optionally seed with a
 * category slug that always matches.
 */
export function getPostsMatching(
  terms: string[],
  { category, limit = 6 }: { category?: string; limit?: number } = {},
): Post[] {
  const needles = terms.map((t) => t.toLowerCase()).filter(Boolean);
  const matches = getAllPosts().filter((p) => {
    if (!isIndexedPost(p.slug)) return false;
    if (category && p.categories.includes(category)) return true;
    const hay = `${p.slug} ${p.title} ${p.tags.join(" ")} ${p.categories.join(" ")}`.toLowerCase();
    return needles.some((n) => hay.includes(n));
  });
  // A guide with the topic in its title beats one that only shares a tag. Whole
  // word starts only: "rent" is not in "parents".
  const starts = needles.map((n) => new RegExp(`\\b${n.replace(/[^\w\s]/g, "\\$&")}`));
  const inTitle = (p: Post) => starts.some((re) => re.test(p.title.toLowerCase()));
  return mostUsefulFirst(matches, inTitle).slice(0, limit);
}
/** Hand-picked guides, in the order given. Throws at build time if one is missing. */
export function getPostsBySlugs(slugs: string[]): Post[] {
  return slugs.map(getPostBySlug);
}
export function getPostsByTag(slug: string): Post[] {
  return mostUsefulFirst(getAllPosts().filter((p) => p.tags.includes(slug)));
}

/**
 * Category pages kept out of search results: they hold a handful of posts, or mostly
 * the same posts as another category. They stay live and their links are followed.
 */
const NOINDEX_CATEGORIES = new Set([
  "condos",
  "constuction-to-perm",
  "data",
  "general-info",
  "guest-blog-contribution",
  "interesting",
  "jumbo",
  "market-updates",
  "pmi",
  "recent-changes",
  "regulation",
  "rehabrenovation",
  "success-stories",
  "team-news",
  "training",
]);

/**
 * Guest, recruiting and marketing posts that are not about getting a mortgage. They
 * stay live for their old links, but out of search results and off other guides.
 */
const OFF_TOPIC_POSTS = new Set([
  "best-mortgage-articles",
  "home-security",
  "how-our-communication-and-updates-help-buyers-and-realtors",
  "landlord-insurance",
  "pests-hvac",
  "real-estate-seo",
  "realtor-reviews",
  "team-move-offers-financing-dreams-realtor-continuing-education-class",
  "we-are-hiring-loan-officers-join-team-move-to-build-your-own-success-story",
  "wood-destroying-insect-report-wdir-important",
]);

export const isIndexedCategory = (slug: string) => !NOINDEX_CATEGORIES.has(slug);
export const isIndexedPost = (slug: string) => !OFF_TOPIC_POSTS.has(slug);

/** Robots tag for a page that stays live and crawlable but out of search results. */
export const NOINDEX_FOLLOW = { index: false, follow: true } as const;

/** Broad catch-all categories that shouldn't outrank a specific loan program match. */
const GENERIC_CATEGORIES = new Set([
  "frequently-asked-questions",
  "general-info",
  "tips",
  "interesting",
  "products",
]);

/** Related posts: match specific loan/topic categories when present, then reviewed/evergreen, then newest. */
export function getRelatedPosts(post: Post, limit = 3): Post[] {
  const specific = post.categories.filter((c) => !GENERIC_CATEGORIES.has(c));
  const matchPool = specific.length ? specific : post.categories;
  const others = getAllPosts().filter((p) => p.slug !== post.slug && isIndexedPost(p.slug));
  const scored = others
    .map((p) => ({
      p,
      score: p.categories.filter((c) => matchPool.includes(c)).length,
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        shelf(a.p) - shelf(b.p) ||
        (b.p.reviewed ?? "").localeCompare(a.p.reviewed ?? "") ||
        b.p.date.localeCompare(a.p.date),
    );
  return scored.slice(0, limit).map((s) => s.p);
}
