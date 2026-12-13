import { getProjectBySlug, projects } from "@/lib/projects";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();

  return (
    <main className="mx-auto min-h-screen w-[calc(100%_-_32px)] max-w-[760px] px-6 pt-28 pb-20 sm:w-[calc(100%_-_48px)] sm:px-8 sm:pt-36">
      <Link
        href="/#work"
        className="technical-label inline-flex items-center gap-2 text-copy transition-colors hover:text-ink"
      >
        <ArrowLeft size={14} /> Back to work
      </Link>

      <div className="mt-8 grid gap-8 border-b border-rule pb-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h1 className="font-display text-[2.2rem] leading-none font-bold tracking-[-0.03em] sm:text-[3rem]">
            {project.title}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-copy">
            {project.subtitle}
          </p>
        </div>
        <div className="flex gap-2 md:justify-end">
          <a
            href={project.links.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-2 border border-rule px-4 font-mono text-[0.68rem] uppercase text-ink transition-colors hover:border-zinc-600"
          >
            Live project <ArrowUpRight size={14} />
          </a>
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="View source code"
            className="flex size-10 items-center justify-center border border-rule text-copy transition-colors hover:border-zinc-600 hover:text-ink"
          >
            <Github size={16} />
          </a>
        </div>
      </div>

      <div className="grid gap-8 border-b border-rule py-10 md:grid-cols-[180px_1fr]">
        <div>
          <p className="technical-label text-copy">Overview</p>
          <p className="mt-3 text-sm leading-6 font-semibold text-ink">
            {project.outcome}
          </p>
        </div>
        <p className="text-base leading-7 text-copy">{project.description}</p>
      </div>

      <div className="grid gap-4 border-b border-rule py-8 sm:grid-cols-3">
        {[
          ["Role", project.role],
          ["Category", project.category],
          ["Year", project.year],
        ].map(([label, value]) => (
          <div key={label} className="border-t border-rule pt-3">
            <p className="technical-label text-copy">{label}</p>
            <p className="mt-1.5 text-sm text-ink">{value}</p>
          </div>
        ))}
      </div>

      <div className="border-b border-rule py-8">
        <p className="technical-label text-copy">What I built</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {project.highlights.map((highlight, index) => (
            <div
              key={highlight}
              className="flex gap-3 text-sm leading-6 text-copy"
            >
              <span className="technical-label text-zinc-500">
                0{index + 1}
              </span>
              <span>{highlight}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-b border-rule py-6">
        <p className="technical-label text-copy">Built with</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          {project.stack.map((tech) => (
            <span key={tech} className="technical-label text-ink">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 pt-8 md:grid-cols-2">
        {project.images.map((image, index) => (
          <div
            key={`${image}-${index}`}
            className="relative aspect-[1.4] overflow-hidden border border-rule bg-zinc-900"
          >
            <Image
              src={image}
              alt={`${project.title} interface view ${index + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </main>
  );
}
