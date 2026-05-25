import Link from "next/link";
import { portfolioProjects } from "@/data/portfolio";
import { resumeData } from "@/data/resume";

const featured = portfolioProjects.slice(0, 3);
const yearsExp = new Date().getFullYear() - 2017;

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-accent-strong/20 blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-32 md:pb-40">
          <div className="flex items-center gap-3 mb-8">
            <span className="inline-block w-2 h-2 bg-accent-strong animate-pulse" />
            <span className="mono text-xs uppercase tracking-widest text-muted">
              Available for freelance &amp; full-time · Kathmandu / Remote
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] mb-6">
            <span className="block">Savin</span>
            <span className="block">
              Bhandari
              <span className="text-accent-strong">.</span>
            </span>
          </h1>

          <div className="max-w-3xl">
            <p className="mono text-sm md:text-base text-muted mb-6 uppercase tracking-wider">
              <span className="text-accent-strong">{">"}</span>{" "}
              Frontend-focused full stack engineer · {yearsExp}+ yrs · React /
              Next.js / MERN / Web3
            </p>
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed">
              I build production web UIs that don't fall over. From MERN
              fundraising platforms and React dApps to A/B variants and CMS
              sites — I've shipped them, broken them, and shipped them again.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Link
              href="/portfolio"
              className="group inline-flex items-center justify-center gap-2 bg-accent-strong text-background font-bold mono text-sm uppercase tracking-wider px-6 py-4 hover:bg-accent transition"
            >
              See the work
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 border border-border text-foreground font-bold mono text-sm uppercase tracking-wider px-6 py-4 hover:border-accent-strong hover:text-accent-strong transition"
            >
              Read the résumé
            </Link>
          </div>
        </div>
      </section>

      {/* MARQUEE / STACK STRIP */}
      <section className="border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="mono text-xs uppercase tracking-widest text-muted mb-4">
            // Stack
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg md:text-2xl font-bold tracking-tight">
            {[
              "React",
              "Next.js",
              "TypeScript",
              "Node.js",
              "MongoDB",
              "Tailwind",
              "Solidity",
              "The Graph",
              "Jest",
              "PHP",
            ].map((s) => (
              <span key={s} className="hover:text-accent-strong transition">
                {s}
                <span className="text-accent-strong">.</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="mono text-xs uppercase tracking-widest text-muted mb-3">
              // Selected work
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight">
              Things I&apos;ve shipped
              <span className="text-accent-strong">.</span>
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="mono text-sm uppercase tracking-wider underline underline-offset-4 decoration-accent-strong decoration-2 hover:text-accent-strong transition"
          >
            All projects →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((project, i) => (
            <Link
              key={project.id}
              href="/portfolio"
              className="group relative border border-border bg-surface p-6 hover:border-accent-strong transition"
            >
              <div className="flex items-start justify-between mb-8">
                <span className="mono text-xs uppercase tracking-widest text-muted">
                  0{i + 1} / {String(featured.length).padStart(2, "0")}
                </span>
                <span className="mono text-xs uppercase tracking-widest text-muted">
                  {project.year}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-3 group-hover:text-accent-strong transition">
                {project.title}
              </h3>
              <p className="text-muted text-sm mb-6 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="mono text-xs uppercase tracking-wider px-2 py-1 border border-border text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <span className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition text-accent-strong">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* QUICK FACTS / TIMELINE PEEK */}
      <section className="border-y border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <p className="mono text-xs uppercase tracking-widest text-muted mb-2">
                // Years building
              </p>
              <p className="text-6xl md:text-7xl font-black tracking-tighter">
                {yearsExp}+
                <span className="text-accent-strong">.</span>
              </p>
            </div>
            <div>
              <p className="mono text-xs uppercase tracking-widest text-muted mb-2">
                // Currently at
              </p>
              <p className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
                {resumeData.experience[0].company}
                <span className="text-accent-strong">.</span>
              </p>
              <p className="mono text-xs uppercase tracking-widest text-muted mt-1">
                {resumeData.experience[0].title}
              </p>
            </div>
            <div>
              <p className="mono text-xs uppercase tracking-widest text-muted mb-2">
                // Based in
              </p>
              <p className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
                Kathmandu, NP
                <span className="text-accent-strong">.</span>
              </p>
              <p className="mono text-xs uppercase tracking-widest text-muted mt-1">
                Open to remote
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="relative border border-border bg-surface p-10 md:p-16 overflow-hidden">
          <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-accent-strong/10 blur-3xl rounded-full pointer-events-none" />
          <p className="mono text-xs uppercase tracking-widest text-muted mb-4">
            // 03 — Say hi
          </p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 max-w-3xl">
            Hiring, collaborating, or just curious?{" "}
            <span className="text-accent-strong">Drop a line.</span>
          </h2>
          <a
            href="mailto:sansiven@gmail.com"
            className="inline-flex items-center gap-3 bg-accent-strong text-background font-bold mono text-sm uppercase tracking-wider px-6 py-4 hover:bg-accent transition"
          >
            sansiven@gmail.com →
          </a>
        </div>
      </section>
    </div>
  );
}
