import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

const Hero = () => (
  <section id="home" className="border-b border-rule pt-24 sm:pt-28">
    <div className="mx-auto w-[calc(100%_-_32px)] max-w-[760px] px-6 sm:w-[calc(100%_-_48px)] sm:px-8">
      <div className="hero-rise py-7 sm:py-9">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
          <div className="relative shrink-0">
            <div className="relative size-20 overflow-hidden rounded-xl border border-rule bg-zinc-900 shadow-md sm:size-[136px]">
              <Image
                src="/dp.jpeg"
                alt="Ojomona Ethan Inedu"
                width={136}
                height={136}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="min-w-0">
            <h1 className="font-display text-[1.65rem] leading-[1.05] font-bold tracking-[-0.02em] text-ink sm:text-[2.1rem]">
              Ojomona Ethan Inedu{" "}
              <ArrowUpRight
                aria-hidden="true"
                size={20}
                strokeWidth={2.5}
                className="inline-block shrink-0 align-[0.08em] text-signal"
              />
            </h1>

            <a
              href="https://x.com/monaski_"
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-block font-mono text-[13px] text-copy transition-colors hover:text-ink"
            >
              @monaski_
            </a>

            <p className="mt-2.5 text-sm font-semibold text-ink sm:text-[15px]">
              Building{" "}
              <Link
                href="/projects/zury"
                className="transition-colors hover:text-signal"
              >
                Zury
              </Link>{" "}
              <ArrowUpRight
                aria-hidden="true"
                size={12}
                className="inline-block text-signal"
              />
            </p>

            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[12px] text-copy">
              <span className="flex items-center gap-1.5">
                <MapPin size={13} className="shrink-0" />
                Nigeria
              </span>
              <span className="text-zinc-600">·</span>
              <span className="flex items-center gap-1.5 text-emerald-400/80">
                <span
                  className="size-1.5 rounded-full bg-emerald-400/70"
                  aria-hidden="true"
                />
                Available to work
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
