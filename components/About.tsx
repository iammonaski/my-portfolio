const About = () => (
  <section id="about" className="border-b border-rule">
    <div className="mx-auto w-[calc(100%_-_32px)] max-w-[760px] px-6 py-20 sm:w-[calc(100%_-_48px)] sm:px-8 sm:py-24">
      <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.02em] sm:text-[1.8rem]">
        About
      </h2>
      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.15fr] md:gap-14">
        <p className="font-display text-[1.4rem] leading-[1.25] tracking-[-0.02em] sm:text-[1.55rem]">
          I work where product decisions and engineering decisions become the
          same thing.
        </p>
        <div className="text-[15px] leading-7 text-copy">
          <p>
            I&apos;m Ojomona Ethan Inedu, a full-stack engineer taking web
            products from the first useful interaction through the systems that
            keep them reliable.
          </p>
          <p className="mt-4">
            My default is clear interfaces, deliberate architecture, and code
            another engineer can understand later. Based in Nigeria and
            available for remote product work.
          </p>
          <div className="mt-7 flex gap-6 font-mono text-[0.68rem] uppercase">
            <a
              className="transition-colors hover:text-ink"
              href="https://github.com/skidev101"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span className="text-signal">↗</span>
            </a>
            <a
              className="transition-colors hover:text-ink"
              href="mailto:skidev101@gmail.com"
            >
              Email <span className="text-signal">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
