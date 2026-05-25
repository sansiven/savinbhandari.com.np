import Link from "next/link";

interface BlogCardProps {
  index: number;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  slug: string;
}

export default function BlogCard({
  index,
  title,
  excerpt,
  date,
  tags,
  slug,
}: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="block group">
      <article className="grid md:grid-cols-12 gap-4 md:gap-8 py-8 border-t border-border first:border-t-0 hover:bg-surface/50 transition px-2 -mx-2">
        <div className="md:col-span-2">
          <p className="mono text-xs uppercase tracking-widest text-muted">
            {String(index + 1).padStart(2, "0")}
          </p>
          <time
            dateTime={date}
            className="mono text-xs uppercase tracking-widest text-muted mt-2 block"
          >
            {new Date(date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </time>
        </div>

        <div className="md:col-span-8">
          <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-tight group-hover:text-accent-strong transition">
            {title}
            <span className="text-accent-strong">.</span>
          </h3>
          <p className="text-muted leading-relaxed mt-3">{excerpt}</p>
        </div>

        <div className="md:col-span-2 flex flex-wrap gap-2 md:justify-end content-start">
          {tags.map((tag) => (
            <span
              key={tag}
              className="mono text-[10px] uppercase tracking-wider px-2 py-1 border border-border text-muted h-fit"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>
    </Link>
  );
}
