import { Briefcase, Folder, Github, Mail, User, Wrench } from "lucide-react";

const items = [
  { label: "About", href: "/#about", Icon: User },
  { label: "Contact", href: "/#contact", Icon: Mail },
  { label: "Projects", href: "/#work", Icon: Folder },
  { label: "Experience", href: "/#experience", Icon: Briefcase },
  { label: "Skills", href: "/#skills", Icon: Wrench },
  {
    label: "GitHub",
    href: "https://github.com/skidev101",
    Icon: Github,
    external: true,
  },
];

const SideNav = () => (
  <nav
    aria-label="On this page"
    className="group/rail fixed top-[42%] left-[calc(50%_+_404px)] z-40 hidden -translate-y-1/2 flex-col items-start gap-0.5 xl:flex"
  >
    <span className="technical-label mb-1.5 pl-2 text-zinc-600 opacity-0 transition-opacity duration-200 group-hover/rail:opacity-100 group-focus-within/rail:opacity-100">
      On this page
    </span>

    {items.map(({ label, href, Icon, external }) => (
      <a
        key={label}
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="group/item flex items-center gap-2.5 rounded-md px-2 py-1.5 text-zinc-500 transition-colors duration-200 hover:bg-zinc-900/60 hover:text-ink hover:[background-image:repeating-linear-gradient(45deg,rgba(255,255,255,0.04)_0,rgba(255,255,255,0.04)_1px,transparent_1px,transparent_5px)]"
      >
        <Icon
          size={18}
          strokeWidth={1.5}
          aria-hidden="true"
          className="shrink-0"
        />
        <span className="w-0 -translate-x-1 overflow-hidden whitespace-nowrap text-[13px] opacity-0 transition-all duration-300 group-hover/rail:w-36 group-hover/rail:translate-x-0 group-hover/rail:opacity-100 group-focus-within/rail:w-36 group-focus-within/rail:translate-x-0 group-focus-within/rail:opacity-100">
          {label}
        </span>
      </a>
    ))}
  </nav>
);

export default SideNav;
