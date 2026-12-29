import type { Post } from "@/lib/content";
import { ArticleRow } from "./ArticleRow";
import { CtaBlock } from "./CtaBlock";
import { PageHead } from "./PageHead";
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
  /** Optional section rendered between the header and the list of guides, used
   *  to put a topic video playlist above them. Rendered bare, so it must bring
   *  its own margins (and can render nothing). */
  aboveGrid?: React.ReactNode;
}) {
  return (
    <div className="wrap stack">
      <div>
        <PageHead title={title} intro={description} />
        {aboveGrid}
        {posts.length ? (
          <ul className="rows">
            {posts.map((post) => (
              <ArticleRow key={post.slug} post={post} as="h2" />
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-lg text-ink-dim">No guides here yet.</p>
        )}
        <Pagination page={page} totalPages={totalPages} rootPath={rootPath} />
      </div>

      <CtaBlock />
    </div>
  );
}
