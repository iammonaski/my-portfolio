import ScrollFade from "@/components/ScrollFade";
import ScrollRevealText from "@/components/ScrollRevealText";
import { ArrowUpRight, Github, Mail } from "lucide-react";

const LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/iammonaski",
    icon: Github,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:skidev101@gmail.com",
    icon: Mail,
    external: false,
  },
];

const About = () => (
  <section id="about" className="border-b border-rule">
    <div className="mx-auto w-[calc(100%_-_32px)] max-w-[760px] px-6 py-20 sm:w-[calc(100%_-_48px)] sm:px-8 sm:py-24">
      <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.02em] text-ink/85 sm:text-[1.8rem]">
        About
      </h2>
      <div className="mt-8 gap-8 md:grid-cols-[1fr_1.15fr] md:gap-14">
        <ScrollRevealText
          text="I work where product decisions and engineering decisions become the same thing."
          className="font-display text-[1.4rem] leading-[1.25] tracking-[-0.02em] sm:text-[1.55rem]"
        />
        <ScrollFade className="text-[15px] leading-7 text-copy">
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
          <div className="mt-7 flex flex-wrap gap-2.5">
            {LINKS.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external && { target: "_blank", rel: "noreferrer" })}
                className="group inline-flex items-center gap-2 rounded-full border border-rule px-3 py-1.5 font-mono text-[0.68rem] uppercase transition-colors hover:border-zinc-600 hover:text-ink"
              >
                <Icon size={13} className="shrink-0 text-signal" />
                {label}
                <ArrowUpRight
                  size={13}
                  className="shrink-0 text-zinc-600 transition-colors group-hover:text-signal"
                />
              </a>
            ))}
          </div>
        </ScrollFade>
      </div>
    </div>
  </section>
);

export default About;
