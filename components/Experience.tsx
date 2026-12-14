import { experience } from "@/lib/experience";

const Experience = () => (
  <section id="experience" className="border-b border-rule">
    <div className="mx-auto w-[calc(100%_-_32px)] max-w-[760px] px-6 py-20 sm:w-[calc(100%_-_48px)] sm:px-8 sm:py-24">
      <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.02em] text-ink/85 sm:text-[1.8rem]">
        Experience
      </h2>
      <div className="mt-8">
        {experience.map((item) => (
          <article
            key={`${item.company}-${item.role}`}
            className="grid gap-2 border-t border-rule py-6 sm:grid-cols-[1fr_auto] sm:gap-x-8"
          >
            <div>
              <h3 className="font-display text-xl font-medium tracking-[-0.01em]">
                {item.role}
              </h3>
              <p className="mt-1 text-sm text-copy">{item.company}</p>
            </div>
            <p className="technical-label text-zinc-500 sm:pt-1.5">
              {item.period}
            </p>
            <p className="max-w-xl text-sm leading-6 text-copy sm:col-start-1">
              {item.summary}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
