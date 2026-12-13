import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/projects";

const Projects = () => (
  <section id="work" className="border-b border-rule">
    <div className="mx-auto w-[calc(100%_-_32px)] max-w-[760px] px-6 py-20 sm:w-[calc(100%_-_48px)] sm:px-8 sm:py-24">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.02em] sm:text-[1.8rem]">
          Projects
        </h2>
        <a
          className="technical-label text-copy transition-colors hover:text-ink"
          href="https://github.com/skidev101"
          target="_blank"
          rel="noreferrer"
        >
          View GitHub <span className="text-signal">↗</span>
        </a>
      </div>
      <p className="mt-4 max-w-md text-sm leading-6 text-copy">
        Products I designed, built, and shipped across interfaces,
        infrastructure, and real-world workflows.
      </p>
      <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
