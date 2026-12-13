"use client";

import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navigation = [
  { number: "01", label: "Work", href: "/#work" },
  { number: "02", label: "About", href: "/#about" },
  { number: "03", label: "Experience", href: "/#experience" },
  { number: "04", label: "Contact", href: "/#contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="relative mx-auto w-[calc(100%_-_32px)] max-w-[760px] sm:w-[calc(100%_-_48px)]">
        <div className="flex h-16 items-center justify-between border-x border-b border-rule bg-canvas/80 px-6 backdrop-blur-xl supports-[backdrop-filter]:bg-canvas/65 sm:px-8">
          <Link
            href="/"
            className="font-serif text-[26px] leading-none tracking-[-0.02em] text-ink transition-colors hover:text-signal"
            onClick={() => setOpen(false)}
          >
            Monaski
          </Link>

          <div className="flex items-center gap-6 sm:gap-7">
            <nav
              className="hidden items-center gap-6 text-[13px] text-copy md:flex sm:gap-7"
              aria-label="Primary navigation"
            >
              {navigation.map((item) => (
                <a
                  key={item.href}
                  className="transition-colors hover:text-ink"
                  href={item.href}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="/assets/resume/Ojomona_Inedu_Resume.pdf"
              download
              aria-label="Download résumé"
              title="Résumé"
              className="hidden size-9 items-center justify-center rounded-full border border-rule text-copy transition-colors hover:border-zinc-600 hover:text-ink md:flex"
            >
              <FileText size={15} />
            </a>

            <button
              type="button"
              className="flex size-9 items-center justify-center text-ink transition-colors hover:text-signal md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-navigation"
            className="absolute inset-x-0 top-full mt-2 border border-rule bg-[#101010]/95 p-3 backdrop-blur-2xl md:hidden"
            aria-label="Mobile navigation"
          >
            <div>
              {navigation.map((item) => (
                <a
                  key={item.href}
                  className="group flex items-center justify-between px-2 py-3.5 transition-colors hover:text-signal"
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  <span className="font-display text-2xl tracking-[-0.025em]">
                    {item.label}
                  </span>
                  <span className="technical-label text-zinc-600 transition-colors group-hover:text-signal">
                    {item.number}
                  </span>
                </a>
              ))}
            </div>

            <a
              className="mt-3 flex items-center justify-between bg-ink px-4 py-3.5 font-mono text-[0.68rem] uppercase text-canvas transition-colors hover:bg-signal"
              href="/assets/resume/Ojomona_Inedu_Resume.pdf"
              download
            >
              Download résumé <FileText size={15} />
            </a>

            <div className="mt-3 grid grid-cols-3 border-t border-rule pt-3">
              <a
                className="flex min-h-12 flex-col items-center justify-center gap-1.5 text-zinc-500 transition-colors hover:text-signal"
                href="https://github.com/skidev101"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={15} />
                <span className="font-mono text-[0.58rem] uppercase">
                  GitHub
                </span>
              </a>
              <a
                className="flex min-h-12 flex-col items-center justify-center gap-1.5 border-x border-rule text-zinc-500 transition-colors hover:text-signal"
                href="https://linkedin.com/in/ojomonaethaninedu"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={15} />
                <span className="font-mono text-[0.58rem] uppercase">
                  LinkedIn
                </span>
              </a>
              <a
                className="flex min-h-12 flex-col items-center justify-center gap-1.5 text-zinc-500 transition-colors hover:text-signal"
                href="https://x.com/monaski_"
                target="_blank"
                rel="noreferrer"
                aria-label="X / Twitter"
              >
                <ArrowUpRight size={15} />
                <span className="font-mono text-[0.58rem] uppercase">
                  X / Twitter
                </span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
