import { Sparkles, GraduationCap, Radio } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, STUDIO_CONFIG } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b-2 border-[#1C1210] bg-[#FBF7EE] py-20 text-[#1C1210] graph-paper md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Bold Editorial Identity Badge Card (No Personal Photo) */}
          <Reveal className="lg:col-span-5">
            <div className="relative border-2 border-[#1C1210] bg-[#1E4BFF] p-7 text-[#FBF7EE] zine-shadow-cherry sm:p-9">
              <div className="flex items-center justify-between border-b-2 border-[#FBF7EE]/30 pb-4">
                <span className="bg-[#F7E072] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#1C1210]">
                  Press Pass · 2026
                </span>
                <Sparkles className="h-5 w-5 text-[#F7E072]" />
              </div>

              <p className="mt-7 font-hand text-3xl text-[#F7E072]">hello, I&apos;m</p>
              <h3 className="mt-1 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl">
                Bhavika
                <br />
                Melwani
              </h3>

              <div className="mt-7 space-y-3 border-t-2 border-[#FBF7EE]/30 pt-5 text-sm">
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 shrink-0 text-[#F7E072]" />
                  <span>
                    <strong>{STUDIO_CONFIG.education}</strong> · Medi-Caps University
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Radio className="h-5 w-5 shrink-0 text-[#F4A7C1]" />
                  <span>
                    <strong>{STUDIO_CONFIG.position}</strong> · Media Club
                  </span>
                </div>
              </div>

              {/* Expressive Tag Cloud */}
              <div className="mt-7 flex flex-wrap gap-2">
                {['Ideas', 'Storytelling', 'Pop Culture', 'Campus Media', 'Brand Vibe', 'Reels'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="border border-[#1C1210] bg-[#FBF7EE] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#1C1210]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              {/* Rotated Sticker */}
              <div className="mt-8 inline-block -rotate-2 border-2 border-[#1C1210] bg-[#F4A7C1] px-4 py-2 text-[#1C1210] zine-shadow-sm">
                <span className="font-hand text-xl font-bold">
                  not an agency — just real curiosity ✦
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Heading + Bio + 4 Colorful Highlight Cards */}
          <div className="lg:col-span-7 lg:pl-4">
            <Reveal>
              <span className="inline-block border-2 border-[#1C1210] bg-[#F7E072] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#1C1210]">
                About Me
              </span>
              <h2 className="mt-4 font-serif text-[clamp(2.6rem,4.8vw,4.3rem)] font-normal italic leading-[0.98] text-[#1C1210]">
                Creative by instinct.{' '}
                <span className="font-display text-[0.84em] font-semibold not-italic uppercase text-[#9E1B32]">
                  Curious
                </span>{' '}
                by nature.
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <p className="mt-6 max-w-2xl text-lg font-medium leading-[1.7] text-[#1C1210] md:text-[20px]">
                &ldquo;I&apos;m Bhavika, a B.Tech CSE student and Head of Media Club at Medi-Caps
                University who enjoys content ideation, creative storytelling, and social media
                planning — now helping cafes and small food businesses build warmer, more
                thoughtful Instagram feeds.&rdquo;
              </p>
              <p className="mt-4 max-w-xl border-l-4 border-[#9E1B32] bg-[#F4ECDC] px-4 py-3 text-sm leading-relaxed text-[#1C1210]/85">
                <strong>Transparency:</strong> I haven&apos;t managed paid cafe clients yet.{' '}
                <strong>The Sunday Brew</strong> and <strong>Little Crumb</strong> are original{' '}
                <strong>fictional concept projects</strong> created to show how I think, plan,
                and art-direct food &amp; coffee content.
              </p>
            </Reveal>

            {/* 4 Color-Blocked Highlights */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <Reveal key={item.index} delay={idx * 70}>
                  <div
                    className="h-full border-2 border-[#1C1210] p-6 zine-shadow zine-hover"
                    style={{ backgroundColor: item.color, color: item.textColor }}
                  >
                    <span className="font-display text-xs font-extrabold tracking-[0.2em] opacity-80">
                      {item.index}
                    </span>
                    <h3 className="mt-3 font-serif text-3xl italic leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed opacity-92">{item.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
