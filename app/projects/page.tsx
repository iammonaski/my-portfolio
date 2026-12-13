import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main className="mx-auto min-h-screen w-[calc(100%_-_32px)] max-w-[760px] px-6 pt-32 pb-20 sm:w-[calc(100%_-_48px)] sm:px-8 sm:pt-40">
      <h1 className="font-display text-[2rem] font-bold tracking-[-0.02em] sm:text-[2.4rem]">
        Projects
      </h1>
      <p className="mt-4 max-w-lg text-sm leading-6 text-copy">
        Designed, engineered, and shipped by Monaski across product interfaces
        and full-stack systems.
      </p>
      <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </main>
  );
}
