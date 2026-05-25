import BlogCard from "@/components/BlogCard";
import { blogPosts } from "@/data/blog";

export default function Blog() {
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <p className="mono text-xs uppercase tracking-widest text-muted mb-4">
            // Writing · {sortedPosts.length} posts
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter mb-6">
            Notes from the
            <br />
            <span className="text-accent-strong">frontend</span>.
          </h1>
          <p className="text-xl text-muted max-w-3xl leading-relaxed">
            Occasional posts on React, Web3, A/B testing, and the lessons
            production teaches that bootcamps can&apos;t.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {sortedPosts.length > 0 ? (
          <div>
            {sortedPosts.map((post, i) => (
              <BlogCard
                key={post.id}
                index={i}
                title={post.title}
                excerpt={post.excerpt}
                date={post.date}
                tags={post.tags}
                slug={post.slug}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border border-border bg-surface">
            <p className="mono text-sm uppercase tracking-widest text-muted">
              No posts yet · Check back soon.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
