import ProjectCard from "@/components/ProjectCard";
import { portfolioProjects } from "@/data/portfolio";

export default function Portfolio() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <p className="mono text-xs uppercase tracking-widest text-muted mb-4">
            // Selected work · {portfolioProjects.length} projects
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter mb-6">
            Stuff I&apos;ve actually
            <br />
            <span className="text-accent-strong">shipped</span>.
          </h1>
          <p className="text-xl text-muted max-w-3xl leading-relaxed">
            A mix of MERN platforms, React dApps, marketing sites, and earlier
            PHP work. Real URLs where they exist — case studies are slowly
            coming.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              index={i}
              title={project.title}
              description={project.description}
              role={project.role}
              year={project.year}
              tags={project.tags}
              link={project.link}
              github={project.github}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
