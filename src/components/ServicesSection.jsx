import { ArrowUpRight, Check, Info } from 'lucide-react';
import { PACKAGES, SERVICES_LIST } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ServicesSection({ onSelectPackage }) {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-b-2 border-[#1C1210] bg-[#9E1B32] py-20 text-[#FBF7EE] dot-grid-light md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Bold Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b-4 border-[#F7E072] pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block border-2 border-[#1C1210] bg-[#F7E072] px-3.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#1C1210] -rotate-1">
                Services &amp; Packs
              </span>
              <h2 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-semibold uppercase leading-[0.98] tracking-[-0.025em] text-[#FBF7EE]">
                WHAT WE CAN{' '}
                <span className="font-serif text-[1.15em] font-normal italic lowercase text-[#F7E072]">
                  build
                </span>{' '}
                TOGETHER.
              </h2>
            </div>
            <p className="max-w-md text-sm font-medium leading-relaxed text-[#FBF7EE]/90">
              Honest, beginner-friendly creative support for cafes, bakeries, small brands,
              boutiques, and student projects looking for bold ideas and polished visuals.
            </p>
          </div>
        </Reveal>

        {/* 6 Services Poster Tiles */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((srv, idx) => (
            <Reveal key={srv.index} delay={idx * 50}>
              <div
                className="flex h-full flex-col justify-between border-2 border-[#1C1210] p-6 zine-shadow zine-hover"
                style={{ backgroundColor: srv.accent, color: srv.textColor }}
              >
                <div>
                  <span className="inline-block border border-current px-2 py-0.5 font-display text-[10px] font-extrabold">
                    {srv.index}
                  </span>
                  <h3 className="mt-4 font-serif text-3xl italic leading-tight">
                    {srv.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed opacity-92">{srv.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Editable Introductory Packages */}
        <div className="mt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-hand text-3xl text-[#F7E072]">editable sample pricing ↓</p>
              <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#FBF7EE] md:text-4xl">
                Introductory Packages
              </h3>
            </div>
            <p className="inline-flex items-center gap-2 border border-[#F7E072]/60 bg-[#1C1210]/35 px-3 py-1.5 text-xs text-[#F7E072]">
              <Info className="h-3.5 w-3.5" />
              No fake follower/reach guarantees — just honest creative deliverables.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            {PACKAGES.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 80} className="h-full">
                <div
                  className={`flex h-full flex-col justify-between border-2 border-[#1C1210] p-8 zine-shadow zine-hover ${
                    pkg.featured ? 'lg:-translate-y-3' : ''
                  }`}
                  style={{ backgroundColor: pkg.bg, color: pkg.text }}
                >
                  <div>
                    <span
                      className="inline-block border-2 border-[#1C1210] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FBF7EE]"
                      style={{ backgroundColor: pkg.accent }}
                    >
                      {pkg.tag}
                    </span>

                    <h4 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-tight">
                      {pkg.name}
                    </h4>
                    <div className="mt-3 flex items-baseline gap-2 border-b-2 border-current/25 pb-5">
                      <span className="font-serif text-6xl font-normal italic leading-none">
                        {pkg.price}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider opacity-75">
                        sample rate
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3 text-sm font-semibold">
                      {pkg.includes.map((line) => (
                        <li key={line} className="flex items-center gap-2.5">
                          <Check className="h-4 w-4 shrink-0" style={{ color: pkg.accent }} />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t-2 border-current/20 pt-5">
                    <p className="mb-4 font-hand text-xl opacity-90">Best for: {pkg.bestFor}</p>
                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg.name)}
                      className="group flex w-full items-center justify-center gap-2 border-2 border-[#1C1210] bg-[#1E4BFF] px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#FBF7EE] zine-shadow-sm transition-colors hover:bg-[#9E1B32]"
                    >
                      Ask About This Pack
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
