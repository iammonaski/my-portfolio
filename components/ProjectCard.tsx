import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/types";

const ProjectCard = ({ slug, image, title, subtitle, links }: Project) => (
  <article className="group/article">
    <Link
      href={`/projects/${slug}`}
      className="relative block aspect-[1.35] overflow-hidden border border-rule bg-zinc-900 transition-colors duration-300 group-hover/article:border-zinc-600"
    >
      <Image
        src={image}
        alt={`${title} project preview`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover/article:scale-[1.02]"
      />
    </Link>
    <div className="pt-4">
      <h3 className="font-display text-xl font-semibold tracking-[-0.01em] transition-colors group-hover/article:text-signal">
        {title}
      </h3>
      <p className="mt-1.5 max-w-sm text-sm leading-6 text-copy">{subtitle}</p>
      <div className="technical-label mt-4 flex items-center gap-5">
        <Link
          className="group/link inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          href={`/projects/${slug}`}
        >
          Case file{" "}
          <ArrowUpRight
            size={13}
            className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          />
        </Link>
        <a
          className="group/link inline-flex items-center gap-1.5 text-copy transition-colors hover:text-ink"
          href={links.live}
          target="_blank"
          rel="noreferrer"
        >
          Live{" "}
          <ArrowUpRight
            size={13}
            className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          />
        </a>
      </div>
    </div>
  </article>
);

export default ProjectCard;
