import { ArrowUp } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#FBF7EE] text-[#1C1210]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10">
        <div className="flex flex-col justify-between gap-8 border-b-2 border-[#1C1210] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-hand text-3xl text-[#9E1B32]">thanks for scrolling ✦</p>
            <p className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#1C1210] sm:text-4xl">
              {STUDIO_CONFIG.name}
            </p>
            <p className="mt-1 label-caps text-[10px] font-bold text-[#1E4BFF]">
              Social Media Content Creator &amp; Content Planner for Cafes · {STUDIO_CONFIG.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {[
              { label: 'Cafe Work', href: '#sunday-brew' },
              { label: 'Strategy', href: '#cafe-strategy' },
              { label: 'Bakery', href: '#little-crumb' },
              { label: 'Services', href: '#services' },
              { label: 'Experience', href: '#experience' },
              { label: 'About', href: '#about' },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="border-2 border-[#1C1210] bg-[#FFFFFF] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider hover:bg-[#F7E072] transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#1C1210] bg-[#9E1B32] text-[#FBF7EE] hover:bg-[#1E4BFF] transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-[11px] font-medium text-[#1C1210]/75 md:flex-row md:items-center">
          <p>
            &copy; {year} {STUDIO_CONFIG.name}. Media Club posters are real uploaded campus work
            (collaborative credit). <strong>The Sunday Brew</strong> &amp;{' '}
            <strong>Little Crumb</strong> are original fictional concept campaigns.
          </p>
          <p className="shrink-0 font-bold uppercase tracking-[0.16em] text-[#9E1B32]">
            B.Tech CSE · Head of Media Club
          </p>
        </div>
      </div>
    </footer>
  );
}
