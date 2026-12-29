import { Calendar, Sparkles } from 'lucide-react';
import { CAFE_CONTENT_PILLARS, SUNDAY_BREW_CALENDAR } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function CafeStrategySection() {
  return (
    <section
      id="cafe-strategy"
      className="relative overflow-hidden border-b-2 border-[#1C1210] bg-[#FBF7EE] py-20 text-[#1C1210] dot-grid md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b-4 border-[#1C1210] pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 border-2 border-[#1C1210] bg-[#1E4BFF] px-3.5 py-1 label-caps text-[10px] font-bold text-[#FBF7EE] -rotate-1">
                <Sparkles className="h-3.5 w-3.5 text-[#F7E072]" />
                Cafe Content Strategy
              </span>
              <h2 className="mt-4 max-w-3xl font-display text-[clamp(2rem,4.4vw,3.9rem)] font-semibold leading-[1.03] tracking-[-0.025em] text-[#1C1210]">
                How I&apos;d make your cafe&apos;s Instagram feel{' '}
                <span className="font-serif text-[1.12em] font-normal italic text-[#9E1B32]">
                  more like your brand.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#1C1210]/80">
              A cafe&apos;s feed shouldn&apos;t just say &ldquo;visit us.&rdquo; It should mix
              these five content pillars so every post earns a place on your grid.
            </p>
          </div>
        </Reveal>

        {/* 5 Content Categories */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {CAFE_CONTENT_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.index} delay={idx * 60}>
              <article
                className="flex h-full flex-col justify-between border-2 border-[#1C1210] p-5 zine-shadow zine-hover"
                style={{ backgroundColor: pillar.bg, color: pillar.text }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-bold opacity-80">
                      {pillar.index}
                    </span>
                    <span className="border border-current px-2 py-0.5 label-caps text-[7.5px] font-bold">
                      {pillar.format}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-[26px] italic leading-[1.06]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed opacity-92">{pillar.idea}</p>
                </div>
                <p className="mt-5 border-t border-current/25 pt-3 font-hand text-[19px] leading-snug opacity-95">
                  {pillar.sampleHook}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Sample 7-Day Content Calendar Strip */}
        <Reveal delay={120}>
          <div className="mt-14 border-2 border-[#1C1210] bg-[#FFFFFF] p-6 zine-shadow-cherry sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1C1210] pb-4">
              <div>
                <p className="inline-flex items-center gap-1.5 label-caps text-[10px] font-bold text-[#9E1B32]">
                  <Calendar className="h-3.5 w-3.5" />
                  Sample Weekly Plan · The Sunday Brew (Concept)
                </p>
                <h3 className="mt-1 font-serif text-3xl italic text-[#1C1210]">
                  7-Day Cafe Content Calendar
                </h3>
              </div>
              <span className="bg-[#F7E072] border-2 border-[#1C1210] px-3 py-1 label-caps text-[9.5px] font-bold text-[#1C1210]">
                Balanced Mix · Mon–Sun
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
              {SUNDAY_BREW_CALENDAR.map((d) => (
                <div
                  key={d.day}
                  className="flex flex-col justify-between border-2 border-[#1C1210] bg-[#FBF7EE] p-3.5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-2xl italic leading-none text-[#9E1B32]">
                        {d.day}
                      </span>
                      <span className="label-caps text-[7.5px] font-bold text-[#1E4BFF]">
                        {d.time}
                      </span>
                    </div>
                    <span className="mt-2 inline-block border border-[#1C1210] bg-[#F7E072] px-1.5 py-0.5 label-caps text-[7px] font-bold text-[#1C1210]">
                      {d.pillar}
                    </span>
                    <p className="mt-2 text-xs font-bold leading-snug text-[#1C1210]">
                      {d.topic}
                    </p>
                    <p className="mt-1.5 font-hand text-[15px] leading-snug text-[#1C1210]/80">
                      {d.hook}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-[#1C1210]/20 pt-1.5 label-caps text-[7.5px] font-semibold text-[#1C1210]/65">
                    {d.format}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
