import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText, MapPin } from "lucide-react";
import HeroRole from "./HeroRole";
import Threads from "./Threads";

const Hero = () => (
  <section
    id="home"
    className="relative mx-auto w-[calc(100%_-_32px)] max-w-[760px] pt-24 sm:w-[calc(100%_-_48px)] sm:pt-28"
  >
    <div>
      <Link
        href="#work"
        aria-label="View selected work"
        className="group relative block h-36 overflow-hidden border-y border-rule bg-[#0a0a0a] sm:h-44"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <Threads
            color={[240, 122, 60]}
            amplitude={0.7}
            distance={0.45}
            enableMouseInteraction
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/40 to-transparent" />
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_5px)]" />

        <span className="technical-label absolute top-3 left-3 text-zinc-500">
          Signal field / 001
        </span>
        <span className="absolute right-2 bottom-2 flex items-center gap-2 border border-white/30 bg-black/70 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-white backdrop-blur transition-colors group-hover:bg-white group-hover:text-black">
          Selected work
          <ArrowUpRight size={12} />
        </span>
      </Link>

      <div className="hero-rise border-b border-rule px-6 py-6 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-center sm:text-left">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left">
            <div className="relative grid size-20 shrink-0 select-none place-items-center overflow-hidden rounded-xl border border-rule bg-zinc-900 shadow-md">
              <Image
                src="/dp.png"
                alt="Ojomona Ethan Inedu"
                width={80}
                height={80}
                priority
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] opacity-[0.18]">
                <div className="animate-scanline absolute inset-x-0 top-0 h-1 bg-white/20 blur-[1px]" />
              </div>
            </div>

            <div>
              <h1 className="text-glitch font-serif text-3xl leading-none tracking-tight text-ink sm:text-[38px]">
                Ojomona Ethan Inedu
              </h1>
              <HeroRole />
              <p className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-[11px] text-copy sm:justify-start">
                <span className="flex items-center gap-1">
                  <MapPin size={12} className="shrink-0" />
                  Nigeria
                </span>
                <span className="text-zinc-600">·</span>
                <span className="flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-signal" />
                  Available for work
                </span>
              </p>
            </div>
          </div>

          <a
            href="/assets/resume/Ojomona_Inedu_Resume.pdf"
            download
            className="flex items-center gap-2 rounded-lg border border-rule bg-zinc-900 px-3 py-1.5 font-mono text-[11px] text-copy shadow-sm transition-colors hover:border-zinc-600 hover:text-ink"
          >
            <FileText size={14} />
            <span>Résumé</span>
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
