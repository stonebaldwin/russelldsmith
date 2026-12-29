import type { Post } from "@/lib/content";
import { ArticleCard } from "./ArticleCard";
import { Pagination } from "./Pagination";

export function BlogListing({
  title,
  description,
  posts,
  page = 1,
  totalPages = 1,
  rootPath = "/blog/",
  aboveGrid,
}: {
  title: string;
  description?: string;
  posts: Post[];
  page?: number;
  totalPages?: number;
  rootPath?: string;
  /** Optional section rendered between the header and the article grid — used
   *  to put a topic video playlist above the guides. Rendered bare, so it must
   *  bring its own top margin (and can render nothing). */
  aboveGrid?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-24">
      <header className="max-w-2xl">
        <h1 className="h-page">{title}</h1>
        {description ? <p className="lead mt-4">{description}</p> : null}
      </header>

      {aboveGrid}

      {posts.length ? (
        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-lg text-ink-soft">No guides here yet.</p>
      )}

      <Pagination page={page} totalPages={totalPages} rootPath={rootPath} />
    </div>
  );
}
