import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="mx-auto flex w-[calc(100%_-_32px)] max-w-[760px] flex-col justify-between gap-4 px-6 py-7 text-copy sm:w-[calc(100%_-_48px)] sm:flex-row sm:items-center sm:px-8">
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
        { href: "mailto:skidev101@gmail.com", label: "Email", Icon: Mail },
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
  </footer>
);

export default Footer;
