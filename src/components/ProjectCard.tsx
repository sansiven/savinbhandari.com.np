interface ProjectCardProps {
  index: number;
  title: string;
  description: string;
  role?: string;
  year?: string;
  tags: string[];
  link: string;
  github?: string;
}

export default function ProjectCard({
  index,
  title,
  description,
  role,
  year,
  tags,
  link,
  github,
}: ProjectCardProps) {
  const hasLink = link && link.length > 0;

  return (
    <article className="group relative border border-border bg-surface p-6 md:p-8 hover:border-accent-strong transition flex flex-col h-full">
      <div className="flex items-start justify-between mb-8">
        <span className="mono text-xs uppercase tracking-widest text-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="mono text-xs uppercase tracking-widest text-muted">
          {year}
        </span>
      </div>

      <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-2 group-hover:text-accent-strong transition">
        {title}
        <span className="text-accent-strong">.</span>
      </h3>
      {role && (
        <p className="mono text-xs uppercase tracking-wider text-muted mb-4">
          {role}
        </p>
      )}
      <p className="text-muted leading-relaxed mb-6 grow">{description}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag) => (
          <span
            key={tag}
            className="mono text-[10px] uppercase tracking-wider px-2 py-1 border border-border text-muted group-hover:border-accent-strong/40 transition"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-4 mt-auto">
        {hasLink ? (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="mono text-xs uppercase tracking-wider text-accent-strong underline underline-offset-4 decoration-accent-strong decoration-2 hover:opacity-80"
          >
            Visit ↗
          </a>
        ) : (
          <span className="mono text-xs uppercase tracking-wider text-muted">
            Case study soon
          </span>
        )}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="mono text-xs uppercase tracking-wider text-muted hover:text-foreground"
          >
            GitHub ↗
          </a>
        )}
      </div>
    </article>
  );
}
