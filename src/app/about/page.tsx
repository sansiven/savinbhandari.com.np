import ExperienceCard from "@/components/ExperienceCard";
import { resumeData } from "@/data/resume";

export default function About() {
  return (
    <div>
      {/* HEADER */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <p className="mono text-xs uppercase tracking-widest text-muted mb-4">
            // About / Résumé
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter mb-8">
            Frontend engineer who
            <br />
            ships the boring{" "}
            <span className="text-accent-strong">edge cases</span> too.
          </h1>
          <p className="text-xl text-muted max-w-3xl leading-relaxed">
            {resumeData.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 mono text-xs uppercase tracking-widest text-muted">
            <span>
              <span className="text-accent-strong">⌖</span>{" "}
              {resumeData.location}
            </span>
            <span>
              <span className="text-accent-strong">✉</span> {resumeData.email}
            </span>
            <span>
              <span className="text-accent-strong">☎</span> {resumeData.phone}
            </span>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="mono text-xs uppercase tracking-widest text-muted mb-3">
              // Experience
            </p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Where I&apos;ve been
              <span className="text-accent-strong">.</span>
            </h2>
          </div>
          <p className="mono text-xs uppercase tracking-widest text-muted">
            {resumeData.experience.length} roles · 2017 → now
          </p>
        </div>

        <div>
          {resumeData.experience.map((exp, i) => (
            <ExperienceCard
              key={exp.id}
              index={i}
              total={resumeData.experience.length}
              title={exp.title}
              company={exp.company}
              period={exp.period}
              location={exp.location}
              description={exp.description}
              skills={exp.skills}
            />
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="border-y border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <p className="mono text-xs uppercase tracking-widest text-muted mb-3">
            // Toolkit
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-12">
            Things I reach for
            <span className="text-accent-strong">.</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumeData.skills.map((group) => (
              <div
                key={group.category}
                className="border border-border bg-background p-6"
              >
                <h3 className="mono text-xs uppercase tracking-widest text-accent-strong mb-4">
                  // {group.category}
                </h3>
                <ul className="space-y-1.5">
                  {group.items.map((s) => (
                    <li
                      key={s}
                      className="text-lg font-bold tracking-tight flex items-center gap-2"
                    >
                      <span className="text-accent-strong">▸</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
        <p className="mono text-xs uppercase tracking-widest text-muted mb-3">
          // Education
        </p>
        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-12">
          The paperwork
          <span className="text-accent-strong">.</span>
        </h2>

        <div className="space-y-6">
          {resumeData.education.map((edu) => (
            <div
              key={edu.id}
              className="border border-border bg-surface p-6 md:p-8 grid md:grid-cols-12 gap-4"
            >
              <div className="md:col-span-2">
                <p className="mono text-xs uppercase tracking-widest text-accent-strong">
                  {edu.year}
                </p>
              </div>
              <div className="md:col-span-10">
                <h3 className="text-2xl md:text-3xl font-black tracking-tight">
                  {edu.degree}
                  <span className="text-accent-strong">.</span>
                </h3>
                <p className="mono text-sm uppercase tracking-wider text-muted mt-1 mb-3">
                  {edu.school}
                </p>
                <p className="text-muted">{edu.details}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
