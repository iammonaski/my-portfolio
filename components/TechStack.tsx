const technologies = [
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "Express", slug: "express" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "MongoDB", slug: "mongodb" },
  { name: "Redis", slug: "redis" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "PWA", slug: "pwa" },
  { name: "Vercel", slug: "vercel" },
];

const TechStack = () => (
  <section id="skills" className="border-b border-rule">
    <div className="mx-auto w-[calc(100%_-_32px)] max-w-[760px] px-6 py-20 sm:w-[calc(100%_-_48px)] sm:px-8 sm:py-24">
      <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.02em] text-ink/85 sm:text-[1.8rem]">
        Skills
      </h2>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        {technologies.map((technology) => (
          <div
            key={technology.slug}
            className="flex items-center gap-2.5 text-[13px] text-copy transition-colors hover:text-ink"
          >
            <span className="grid size-7 place-items-center rounded-md border border-rule bg-zinc-900/50">
              <img
                src={`https://cdn.simpleicons.org/${technology.slug}/8a8a84`}
                alt=""
                className="size-3.5 opacity-75"
              />
            </span>
            <span>{technology.name}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TechStack;
