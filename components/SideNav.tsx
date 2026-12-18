"use client";

import { Briefcase, Folder, Github, Mail, User, Wrench } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const items = [
  { label: "About", href: "/#about", section: "about", Icon: User },
  { label: "Projects", href: "/#work", section: "work", Icon: Folder },
  {
    label: "Experience",
    href: "/#experience",
    section: "experience",
    Icon: Briefcase,
  },
  { label: "Skills", href: "/#skills", section: "skills", Icon: Wrench },
  { label: "Contact", href: "/#contact", section: "contact", Icon: Mail },
  {
    label: "GitHub",
    href: "https://github.com/iammonaski",
    Icon: Github,
    external: true,
  },
];

const SideNav = () => {
  const [active, setActive] = useState<string>("about");
  const pathname = usePathname();

  useEffect(() => {
    // The section active is the last one whose top has crossed a reading line
    // a third of the way down the viewport. About is the default so the rail
    // reads as "About" from the very top, where only the short hero is above it.
    const lineRatio = 0.35;
    let frame = 0;

    const update = () => {
      frame = 0;

      if (window.scrollY < 4) {
        setActive("about");
        return;
      }

      const line = window.innerHeight * lineRatio;
      let current = "about";

      for (const item of items) {
        if (!item.section) continue;
        const element = document.getElementById(item.section);
        if (element && element.getBoundingClientRect().top <= line) {
          current = item.section;
        }
      }

      setActive(current);
    };

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    pathname?.startsWith("/dashboard") ? null : (
    <nav
      aria-label="On this page"
      className="group/rail fixed top-[42%] left-[calc(50%_+_404px)] z-40 hidden -translate-y-1/2 flex-col items-center gap-0.5 rounded-md border border-rule/40 bg-canvas px-2 py-3 xl:flex"
    >
      <span className="technical-label pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-zinc-600 opacity-0 transition-opacity duration-200 group-hover/rail:opacity-100 group-focus-within/rail:opacity-100">
        On this page
      </span>

      {items.map(({ label, href, section, Icon, external }) => {
        const isActive = section != null && section === active;

        return (
          <a
            key={label}
            href={href}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            {...(isActive ? { "aria-current": "location" } : {})}
            className={`group/item relative flex size-9 items-center justify-center rounded-md transition-colors duration-200 hover:bg-zinc-900/60 hover:text-ink hover:[background-image:repeating-linear-gradient(45deg,rgba(255,255,255,0.04)_0,rgba(255,255,255,0.04)_1px,transparent_1px,transparent_5px)] ${
              isActive ? "text-signal" : "text-zinc-500"
            }`}
          >
            <Icon
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
              className="shrink-0"
            />
            <span
              className={`pointer-events-none absolute top-1/2 left-full ml-2 -translate-y-1/2 rounded-sm border border-rule bg-canvas px-2 py-1 text-[12px] whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover/item:opacity-100 group-focus-within/item:opacity-100 ${
                isActive ? "text-signal" : "text-ink"
              }`}
            >
              {label}
            </span>
          </a>
        );
      })}
    </nav>
    )
  );
};

export default SideNav;
