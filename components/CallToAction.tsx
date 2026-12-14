import { ArrowUpRight, FileText, Github, Mail } from "lucide-react";
import ContactForm from "./ContactForm";

const CallToAction = () => (
  <section id="contact" className="border-b border-rule">
    <div className="mx-auto w-[calc(100%_-_32px)] max-w-[760px] px-6 py-20 sm:w-[calc(100%_-_48px)] sm:px-8 sm:py-24">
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
    </div>
  </section>
);

export default CallToAction;
