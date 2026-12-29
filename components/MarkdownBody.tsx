import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import { rehypeTables } from "@/lib/rehype-tables";
import { cn } from "@/lib/cn";

/**
 * Renders migrated post bodies as GitHub-flavored Markdown (safe for arbitrary
 * migrated content: no MDX/JSX interpretation of stray {} or <). Heading ids
 * (rehype-slug) match the contents list; internal links use next/link. Also
 * renders the live preview in the CMS.
 */
export function MarkdownBody({ markdown, className }: { markdown: string; className?: string }) {
  return (
    <div className={cn("article-body", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        // rehype-raw first: it parses leftover migrated HTML (data tables) into
        // the tree, so the plugins after it see real elements.
        rehypePlugins={[rehypeRaw, rehypeSlug, rehypeTables]}
        components={{
          // The page title is the only h1.
          h1: ({ id, children }) => <h2 id={id}>{children}</h2>,
          a({ href, children, node, ...props }) {
            void node;
            const url = href ?? "";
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
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
