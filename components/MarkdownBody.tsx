import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import { secureUrl } from "@/lib/https-hosts";
import { rehypeCollapsedTables } from "@/lib/rehype-collapsed-tables";
import { rehypeTables } from "@/lib/rehype-tables";
import { stripShortcodes } from "@/lib/shortcodes";
import { cn } from "@/lib/cn";

/**
 * Renders migrated post bodies as GitHub-flavored Markdown (safe for arbitrary
 * migrated content: no MDX/JSX interpretation of stray {} or <). Heading ids
 * (rehype-slug) match the contents list; internal links use next/link. Also
 * renders the live preview in the CMS.
 *
 * What the migration broke is repaired here, not in the posts: leftover shortcodes,
 * tables that lost their cells or headings, and http links to sites that have https.
 */
export function MarkdownBody({ markdown, className }: { markdown: string; className?: string }) {
  return (
    <div className={cn("article-body", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        // rehype-raw first: it parses leftover migrated HTML (data tables) into
        // the tree, so the plugins after it see real elements.
        rehypePlugins={[rehypeRaw, rehypeSlug, rehypeCollapsedTables, rehypeTables]}
        components={{
          // The page title is the only h1.
          h1: ({ id, children }) => <h2 id={id}>{children}</h2>,
          a({ href, children, node, ...props }) {
            void node;
            const url = secureUrl(href ?? "");
            if (url.startsWith("/")) {
              return (
                <Link href={url} {...props}>
                  {children}
                </Link>
              );
            }
            const external = /^https?:\/\//i.test(url);
            return (
              <a
                href={url}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...props}
              >
                {children}
              </a>
            );
          },
          img({ src, alt }) {
            if (!src || typeof src !== "string") return null;
            // eslint-disable-next-line @next/next/no-img-element
            return <img src={src} alt={alt ?? ""} loading="lazy" decoding="async" />;
          },
        }}
      >
        {stripShortcodes(markdown)}
      </ReactMarkdown>
    </div>
  );
}
