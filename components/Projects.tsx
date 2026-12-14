import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";

const Projects = () => (
  <section id="work" className="border-b border-rule">
    <div className="mx-auto w-[calc(100%_-_32px)] max-w-[760px] px-6 py-20 sm:w-[calc(100%_-_48px)] sm:px-8 sm:py-24">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.02em] text-ink/85 sm:text-[1.8rem]">
          Projects
        </h2>
        <a
          className="technical-label text-copy transition-colors hover:text-ink"
          href="https://github.com/iammonaski"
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

      <div className="mt-10">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group border-t border-rule py-8 sm:py-10"
          >
            <div className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-start md:gap-10">
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`${project.title} case file`}
                className="relative block aspect-[1.55] overflow-hidden border border-rule bg-zinc-900"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </Link>

              <div className="flex flex-col md:border-l md:border-rule md:pl-8">
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                  <h3 className="font-display text-xl font-medium tracking-[-0.01em] transition-colors group-hover:text-signal">
                    <Link href={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>
                  <div className="flex shrink-0 items-center gap-2">
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="technical-label inline-flex items-center gap-1.5 rounded-full border border-rule px-3 py-1.5 text-copy transition-colors hover:border-zinc-600 hover:text-ink"
                    >
                      Live <ArrowUpRight size={11} />
                    </a>
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="technical-label inline-flex items-center gap-1.5 rounded-full border border-rule px-3 py-1.5 text-copy transition-colors hover:border-zinc-600 hover:text-ink"
                    >
                      GitHub <ArrowUpRight size={11} />
                    </a>
                  </div>
                </div>

                <p className="mt-3 line-clamp-3 max-w-md text-sm leading-6 text-copy">
                  <span className="text-ink/80">{project.subtitle}.</span>{" "}
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="technical-label rounded-full border border-rule px-2.5 py-1 text-zinc-500"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="technical-label mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-copy transition-colors group-hover:text-signal"
                >
                  Details
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
