import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Twitter,
} from "lucide-react";
import ContactForm from "./ContactForm";
import Shuffle from "./Shuffle";

const CallToAction = () => (
  <section id="contact" className="border-b border-rule">
    <div className="mx-auto w-[calc(100%_-_32px)] max-w-[760px] px-6 pt-20 pb-14 sm:w-[calc(100%_-_48px)] sm:px-8 sm:pt-24 sm:pb-16">
      <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.02em] text-ink/85 sm:text-[1.8rem]">
        Contact
      </h2>
      <div className="mt-8 grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div>
          <p className="font-display text-[1.4rem] leading-[1.25] tracking-[-0.02em] sm:text-[1.55rem]">
            Let&apos;s build something worth keeping.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-copy">
            Available for product engineering, full-stack builds, and interfaces
            where the details matter.
          </p>
          <a
            href="mailto:skidev101@gmail.com"
            className="mt-7 inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-signal"
          >
            <Mail size={15} className="text-signal" /> skidev101@gmail.com{" "}
            <ArrowUpRight size={13} />
          </a>
          <div className="technical-label mt-6 flex flex-wrap gap-5 text-copy">
            <a
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
              href="https://github.com/iammonaski"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={13} /> GitHub
            </a>
            <a
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
              href="/assets/resume/Ojomona_Inedu_Resume.pdf"
              download
            >
              <FileText size={13} /> Résumé
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
      <div className="mt-16 flex flex-col justify-between gap-4 border-t border-rule pt-6 sm:mt-20 sm:flex-row sm:items-center">
        <span className="technical-label">
          © {new Date().getFullYear()} Monaski
        </span>
        <div className="flex items-center gap-1">
          {[
            {
              href: "https://github.com/iammonaski",
              label: "GitHub",
              Icon: Github,
            },
            {
              href: "https://linkedin.com/in/ojomonaethaninedu",
              label: "LinkedIn",
              Icon: Linkedin,
            },
            { href: "https://x.com/monaski_", label: "X", Icon: Twitter },
            {
              href: "mailto:skidev101@gmail.com",
              label: "Email",
              Icon: Mail,
            },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              className="flex size-9 items-center justify-center text-copy transition-colors hover:text-ink"
              href={href}
              {...(href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
              aria-label={label}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
      {/* The pixel face advances exactly one em per glyph, so "Monaski" is
          seven ems wide. Sizing against the column makes the wordmark fill
          the measure at every width: 100 / 7 ≈ 14.2cqw. */}
      <div className="@container mt-14 text-center sm:mt-16">
        <Shuffle
          text="Monaski"
          tag="p"
          textAlign="center"
          // The wordmark ends the page, so it can never rise as far up the
          // viewport as the default threshold asks. Trigger on entry instead.
          threshold={0}
          // Play again every time the wordmark scrolls back into view, not
          // just the first time.
          triggerOnce={false}
          className="text-[14.2cqw] text-ink/85"
        />
      </div>
    </div>
  </section>
);

export default CallToAction;
