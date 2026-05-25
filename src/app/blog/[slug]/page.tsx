import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
      <Link
        href="/blog"
        className="mono text-xs uppercase tracking-widest text-muted hover:text-accent-strong transition mb-10 inline-block"
      >
        ← Back to writing
      </Link>

      <article>
        <header className="mb-12 pb-10 border-b border-border">
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="mono text-[10px] uppercase tracking-wider px-2 py-1 border border-border text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-[1.05] mb-6">
            {post.title}
            <span className="text-accent-strong">.</span>
          </h1>
          <p className="mono text-xs uppercase tracking-widest text-muted">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span className="mx-2 text-accent-strong">/</span>
            <span>By {post.author}</span>
          </p>
        </header>

        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-lg text-foreground/90 leading-relaxed whitespace-pre-wrap">
            {post.content}
          </p>
        </div>

        <footer className="mt-16 pt-10 border-t border-border">
          <div className="border border-border bg-surface p-6 md:p-8">
            <p className="mono text-xs uppercase tracking-widest text-accent-strong mb-2">
              // Author
            </p>
            <h3 className="text-2xl font-black tracking-tight mb-2">
              {post.author}
              <span className="text-accent-strong">.</span>
            </h3>
            <p className="text-muted">
              Frontend-focused full stack engineer based in Kathmandu.{" "}
              <Link
                href="/about"
                className="underline underline-offset-4 decoration-accent-strong decoration-2 hover:text-accent-strong transition"
              >
                Read the résumé →
              </Link>
            </p>
          </div>
        </footer>
      </article>
    </div>
  );
}
