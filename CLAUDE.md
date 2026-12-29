# CLAUDE.md — russelldsmith.com

Project rules for any agent working in this repo. Read `docs/MIGRATION-BRIEF.md` first — it is the source of truth.

## What this project is
Rebuilding an old WordPress mortgage blog (`teammovemortgage.com`) as a modern Next.js site on Cloudflare Workers at `russelldsmith.com`, migrating all content by scraping, recovering deleted high-value posts from the Wayback Machine, and preserving/recovering SEO via a full 301 redirect layer. Brand: **Russell D Smith**.

## Hard rules (do not violate)
1. **Never change a migrated post's slug.** Old `/blog/{slug}/` → new `/blog/{slug}/`, identical. Slugs are SEO-load-bearing and are the join key for redirects. Rebuilt posts use their original (pre-deletion) slug from `docs/redirect-map.csv`.
2. **Never mass-redirect the old domain to the homepage.** Redirects are per-URL, path-preserving (see brief §7).
3. **The redirect build-time test must pass with zero dead destinations before launch.** Every `legacy_path` in `docs/redirect-map.csv` must resolve to a live 200 page.
4. **Preserve on-page SEO at migration:** keep original title, meta description, H1, body, and internal-link targets. De-brand "Team Move" → Russell D Smith, but do not rewrite copy during migration. Improve content only after launch.
5. **Never hot-link images from teammovemortgage.com.** Download to `/public/images/blog/{slug}/`.
6. **Log, never silently drop.** Any post that can't be fetched must be logged and recovered (Wayback) — never omitted.
7. **The old domain + redirect Worker are keep-forever infrastructure.** Document them as such.
8. **Never change the `/connect/` path.** `app/connect/page.tsx` is the destination behind the QR code printed into Russell's presentation decks and handouts (starting with the NC Realtors REO session). Decks already in the wild cannot be recalled, so the URL is permanent — change what is on the page, never where it lives.

## Content model
- Posts: `/content/blog/{slug}.mdx` with frontmatter (`title, slug, description, date, categories, tags, hero, canonical, source_url`). See brief §4.2.
- Build emits `content-manifest.json` (every slug + source URL + fetch status); the redirect test consumes it.

## Stack
Next.js App Router + TypeScript + Tailwind, deployed on Cloudflare Workers via `@opennextjs/cloudflare` (Wrangler). MDX content. Verify adapter docs before scaffolding.

## Key files
- `docs/MIGRATION-BRIEF.md` — full plan (read fully).
- `docs/redirect-map.csv` — exhaustive redirect map (75 URLs, 2,716 referring domains; 25 rebuilds).
- `docs/live-content-inventory.md` — content cross-check list (not exhaustive; crawl is authoritative).

## Compliance
**Zero corporate lender branding (Dec 28, 2026 relaunch rule — overrides older migration notes):**
- NEVER include any corporate mortgage company name, logo, company NMLS ID, corporate address, corporate phone number, corporate email address, corporate application portal link, or corporate state-license list anywhere in code, MDX posts, metadata, structured data, images, videos, or PDFs.
- Keep Russell D. Smith's individual NMLS ID (`#78989`), Equal Housing Lender statement, and neutral educational/"not a commitment to lend" disclosures cleanly separated in `lib/site.ts` — pending Stone/compliance sign-off on final wording before public relaunch.
- Do not invent email addresses or link to external lender application portals; route inquiries to `/contact/` and configure registration notifications exclusively via the `REGISTER_NOTIFY_EMAILS` Worker secret/env var.
