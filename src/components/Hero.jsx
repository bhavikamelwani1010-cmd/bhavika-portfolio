import { ArrowDownRight, ArrowRight, Sparkles, Star } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/portfolioData';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b-2 border-[#1C1210] bg-[#FBF7EE] dot-grid pt-24 md:pt-28"
    >
      {/* Subtle Color Glow Behind Collage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#F4A7C1]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -left-24 h-72 w-72 rounded-full bg-[#F7E072]/45 blur-3xl"
      />

      {/* Main Split Editorial Collage */}
      <div className="relative mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-12 px-5 py-10 md:px-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
        {/* LEFT — Refined Editorial Typography */}
        <div className="relative z-10 lg:col-span-6">
          {/* Compact Identity Sticker Strip */}
          <div className="animate-hero-pop flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 border-2 border-[#1C1210] bg-[#F7E072] px-3 py-1 label-caps text-[10px] font-semibold text-[#1C1210] zine-shadow-sm -rotate-1">
              <Sparkles className="h-3 w-3 text-[#9E1B32]" />
              Head of Media Club
            </span>
            <span className="inline-flex items-center border-2 border-[#1C1210] bg-[#1E4BFF] px-3 py-1 label-caps text-[10px] font-semibold text-[#FBF7EE] rotate-1">
              Medi-Caps Univ.
            </span>
            <span className="inline-flex items-center border-2 border-[#1C1210] bg-[#F4A7C1] px-3 py-1 label-caps text-[10px] font-semibold text-[#1C1210] -rotate-1">
              B.Tech CSE
            </span>
          </div>

          {/* Main Headline — Exact 3-Line Editorial Hierarchy */}
          <h1
            className="animate-hero-pop hero-headline mt-7 max-w-[640px] uppercase text-[#1C1210]"
            style={{ animationDelay: '0.1s', opacity: 0 }}
          >
            <span className="block whitespace-nowrap">Ideas that</span>
            <span className="block whitespace-nowrap">refuse to</span>
            <span className="relative mt-0.5 inline-block whitespace-nowrap font-serif text-[1.08em] font-normal italic uppercase leading-[0.94] tracking-[-0.01em] text-[#9E1B32]">
              blend in.
              <svg
                aria-hidden="true"
                viewBox="0 0 240 16"
                className="absolute -bottom-1.5 left-0 w-full text-[#1E4BFF]"
                fill="none"
              >
                <path
                  d="M3 11C68 3 165 2 237 10"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Supporting Tagline — Compact Serif Italic + Clean Sans */}
          <p
            className="animate-hero-pop mt-7 text-[19px] leading-[1.4] text-[#1C1210] sm:text-[22px]"
            style={{ animationDelay: '0.2s', opacity: 0 }}
          >
            <span className="font-serif italic text-[1.12em] text-[#9E1B32]">
              A little chaos.
            </span>{' '}
            <span className="font-sans font-medium text-[#1C1210]">
              A lot of creative thinking.
            </span>
          </p>

          {/* Description */}
          <p
            className="animate-hero-pop mt-4 max-w-[460px] font-sans text-[15px] font-normal leading-[1.7] text-[#1C1210]/78 sm:text-[16px]"
            style={{ animationDelay: '0.3s', opacity: 0 }}
          >
            Creative content, visual storytelling &amp; social media ideas for brands with
            personality.
          </p>

          {/* CTAs */}
          <div
            className="animate-hero-pop mt-8 flex flex-wrap items-center gap-3.5"
            style={{ animationDelay: '0.38s', opacity: 0 }}
          >
            <a
              href="#selected-work"
              className="group inline-flex items-center gap-2.5 border-2 border-[#1C1210] bg-[#9E1B32] px-6 py-3.5 label-caps text-[11px] font-bold text-[#FBF7EE] zine-shadow zine-hover"
            >
              See Real Work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#sunday-brew"
              className="group inline-flex items-center gap-2.5 border-2 border-[#1C1210] bg-[#FBF7EE] px-6 py-3.5 label-caps text-[11px] font-bold text-[#1C1210] zine-shadow zine-hover hover:bg-[#F7E072]"
            >
              Concept Campaigns
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Refined Meta Line */}
          <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 border-t-2 border-[#1C1210]/15 pt-4 label-caps text-[10px] font-semibold text-[#1C1210]/65">
            <span>{STUDIO_CONFIG.name}</span>
            <span className="text-[#9E1B32]">✦</span>
            <span>{STUDIO_CONFIG.location}</span>
            <span className="text-[#1E4BFF]">✦</span>
            <span>Real Work + Concept Campaigns</span>
          </div>
        </div>

        {/* RIGHT — Bold Graphic Collage (NO Personal Photo) */}
        <div className="relative flex min-h-[420px] items-center justify-center sm:min-h-[510px] lg:col-span-6 lg:min-h-[560px]">
          {/* Spinning Electric Blue Starburst */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            className="animate-spin-slow pointer-events-none absolute h-[320px] w-[320px] text-[#1E4BFF] opacity-90 sm:h-[430px] sm:w-[430px]"
          >
            <path
              fill="currentColor"
              d="M200 10 L226 112 L318 46 L266 138 L374 128 L280 182 L386 226 L278 228 L334 322 L238 268 L224 384 L182 280 L102 358 L138 256 L28 268 L116 206 L16 146 L126 156 L84 54 L168 124 Z"
            />
          </svg>

          {/* Secondary Pink Circle Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-8 h-32 w-32 rounded-full border-2 border-[#1C1210] bg-[#F4A7C1]"
          />

          {/* Collage Card 1: Real Media Club Recruitment Poster */}
          <a
            href="#selected-work"
            aria-label="Preview real Media Club poster"
            className="animate-float-a absolute top-5 left-2 z-20 w-[44%] max-w-[230px] border-2 border-[#1C1210] bg-[#FBF7EE] p-1.5 zine-shadow transition-transform hover:z-40 hover:scale-105 sm:left-6"
          >
            <div className="aspect-[4/5] overflow-hidden border border-[#1C1210]">
              <img
                src="/assets/mediaclub4.jpg"
                alt="Media Club recruitment campaign poster"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between px-1 label-caps text-[8.5px] font-semibold text-[#1C1210]">
              <span>Real Work</span>
              <span className="text-[#1E4BFF]">Media Club</span>
            </div>
          </a>

          {/* Collage Card 2: The Sunday Brew Poster Peek */}
          <a
            href="#sunday-brew"
            aria-label="Preview The Sunday Brew concept campaign"
            className="animate-float-b absolute right-2 top-16 z-30 w-[47%] max-w-[248px] border-2 border-[#1C1210] bg-[#F7E072] p-2 zine-shadow-cherry transition-transform hover:z-40 hover:scale-105 sm:right-6"
          >
            <div className="aspect-[3/4] overflow-hidden border-2 border-[#1C1210] bg-[#2E1B14]">
              <img
                src="/images/sb-iced-caramel.jpg"
                alt="The Sunday Brew iced caramel latte preview"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-2 flex items-center justify-between px-1">
              <span className="font-serif text-[17px] italic leading-none text-[#1C1210]">
                The Sunday Brew
              </span>
              <span className="bg-[#9E1B32] px-1.5 py-0.5 label-caps text-[7.5px] font-semibold text-[#FBF7EE]">
                Concept
              </span>
            </div>
          </a>

          {/* Collage Card 3: Little Crumb Croissant Peek */}
          <a
            href="#little-crumb"
            aria-label="Preview Little Crumb bakery concept"
            className="absolute bottom-5 left-[12%] z-25 w-[42%] max-w-[215px] -rotate-2 border-2 border-[#1C1210] bg-[#F4A7C1] p-1.5 zine-shadow transition-transform duration-300 hover:z-40 hover:rotate-0 hover:scale-105"
          >
            <div className="aspect-[4/3] overflow-hidden border border-[#1C1210]">
              <img
                src="/images/lc-croissants.jpg"
                alt="Little Crumb butter croissant visual preview"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between px-1 label-caps text-[8.5px] font-semibold text-[#1C1210]">
              <span>Little Crumb</span>
              <span className="text-[#9E1B32]">Bakery</span>
            </div>
          </a>

          {/* Subtle Editorial Sticker */}
          <div className="absolute -bottom-1 right-6 z-40 rotate-4 border-2 border-[#1C1210] bg-[#FBF7EE] px-3.5 py-1.5 zine-shadow-blue sm:right-14">
            <p className="font-hand text-xl font-semibold leading-none text-[#1E4BFF]">
              Vol. 02 — Editorial Cut
            </p>
          </div>

          <div className="absolute top-1 right-[26%] z-40 flex h-14 w-14 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-[#1C1210] bg-[#9E1B32] text-center text-[#F7E072] zine-shadow-sm">
            <Star className="h-3 w-3 fill-current" />
            <span className="mt-0.5 label-caps text-[7px] font-bold leading-tight">
              Ideas
              <br />
              First
            </span>
          </div>

          {/* Handwritten Pointer Note */}
          <p className="pointer-events-none absolute -left-1 bottom-28 z-40 hidden -rotate-12 font-hand text-xl font-semibold text-[#1C1210] sm:block">
            real posters
            <br />
            + concepts ↘
          </p>
        </div>
      </div>

      {/* Bottom Electric Blue Marquee Band */}
      <div className="relative overflow-hidden border-t-2 border-[#1C1210] bg-[#1E4BFF] py-3 text-[#FBF7EE]">
        <div className="animate-marquee whitespace-nowrap label-caps text-[11px] font-semibold sm:text-xs">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 pr-8">
              <span>Content Ideation</span>
              <span className="text-[#F7E072]">✦</span>
              <span>Medi-Caps Media Club</span>
              <span className="text-[#F4A7C1]">●</span>
              <span>Event Creatives</span>
              <span className="text-[#F7E072]">✦</span>
              <span>Social Media Storytelling</span>
              <span className="text-[#F4A7C1]">●</span>
              <span>Cafe &amp; Bakery Concepts</span>
              <span className="text-[#F7E072]">✦</span>
              <span>Editorial Art Direction</span>
              <span className="text-[#F4A7C1]">●</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
