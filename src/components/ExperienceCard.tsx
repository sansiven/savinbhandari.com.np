interface ExperienceCardProps {
  index: number;
  total: number;
  title: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  skills: string[];
}

export default function ExperienceCard({
  index,
  total,
  title,
  company,
  period,
  location,
  description,
  skills,
}: ExperienceCardProps) {
  return (
    <article className="group grid md:grid-cols-12 gap-4 md:gap-8 py-8 border-t border-border first:border-t-0 hover:bg-surface/50 transition px-2 -mx-2">
      <div className="md:col-span-2">
        <p className="mono text-xs uppercase tracking-widest text-muted">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </p>
        <p className="mono text-xs uppercase tracking-widest text-muted mt-2">
          {period}
        </p>
      </div>

      <div className="md:col-span-7">
        <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
          {title}
          <span className="text-accent-strong">.</span>
        </h3>
        <p className="mono text-sm uppercase tracking-wider text-accent-strong mt-1 mb-3">
          @ {company}
          {location ? ` · ${location}` : ""}
        </p>
        <p className="text-muted leading-relaxed">{description}</p>
      </div>

      <div className="md:col-span-3 flex flex-wrap gap-2 md:justify-end content-start">
        {skills.map((skill) => (
          <span
            key={skill}
            className="mono text-[10px] uppercase tracking-wider px-2 py-1 border border-border text-muted h-fit group-hover:border-accent-strong/40 transition"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}
