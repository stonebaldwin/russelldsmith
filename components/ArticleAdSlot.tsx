import { ARTICLE_AD } from "@/lib/adsense";
import { AdUnit } from "./AdUnit";

/**
 * The only ad on the site: one labeled unit after the text of a reviewed article.
 * Renders nothing, and asks for no Google script, unless ads are switched on, a slot
 * ID is set and the article has been reviewed. The script tag lives here and not in
 * the layout, so a page without this unit never loads it.
 */
export function ArticleAdSlot({ reviewed }: { reviewed?: string }) {
  if (!ARTICLE_AD || !reviewed) return null;
  return (
    <aside aria-label="Advertisements" className="ad-slot mt-16 border-y border-line py-6">
      <p className="mb-4 text-sm text-ink-dim">Advertisements</p>
      {/* React puts an async script in the head once, however many times it is rendered. */}
      <script
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ARTICLE_AD.client}`}
        crossOrigin="anonymous"
      />
      <AdUnit client={ARTICLE_AD.client} slot={ARTICLE_AD.slot} />
    </aside>
  );
}
