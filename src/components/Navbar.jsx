import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Cafe Work', href: '#sunday-brew', dot: '#9E1B32' },
  { label: 'Strategy', href: '#cafe-strategy', dot: '#1E4BFF' },
  { label: 'Bakery', href: '#little-crumb', dot: '#F4A7C1' },
  { label: 'Services', href: '#services', dot: '#F7E072' },
  { label: 'Experience', href: '#experience', dot: '#1C1210' },
  { label: 'About', href: '#about', dot: '#9E1B32' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b-2 border-[#1C1210] bg-[#FBF7EE]/96 py-3 backdrop-blur-md'
            : 'border-b-2 border-[#1C1210]/15 bg-[#FBF7EE]/85 py-4 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 md:px-10">
          {/* Bold Zine Wordmark */}
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center border-2 border-[#1C1210] bg-[#9E1B32] font-display text-sm font-bold text-[#F7E072] transition-transform duration-300 group-hover:rotate-12">
              B
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-[-0.02em] text-[#1C1210] sm:text-[17px]">
                Bhavika Melwani
              </span>
              <span className="mt-0.5 label-caps text-[9px] font-semibold text-[#1E4BFF]">
                Social Media for Cafes
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="editorial-link inline-flex items-center gap-1.5 label-caps text-[11px] font-semibold text-[#1C1210] transition-colors hover:text-[#9E1B32]"
              >
                <span
                  className="h-2 w-2 border border-[#1C1210]"
                  style={{ backgroundColor: link.dot }}
                />
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 border-2 border-[#1C1210] bg-[#1E4BFF] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FBF7EE] zine-shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#9E1B32]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center border-2 border-[#1C1210] bg-[#F7E072] text-[#1C1210] zine-shadow-sm lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[80] transition-opacity duration-300 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#1C1210]/65 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 flex h-full w-[88%] max-w-sm flex-col justify-between border-l-4 border-[#1C1210] bg-[#FBF7EE] p-7 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b-2 border-[#1C1210] pb-4">
              <div>
                <p className="font-display text-xl font-extrabold uppercase tracking-tight text-[#1C1210]">
                  {STUDIO_CONFIG.name}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9E1B32]">
                  {STUDIO_CONFIG.position}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center border-2 border-[#1C1210] bg-[#F4A7C1]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-3" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-2 border-[#1C1210] bg-[#FBF7EE] px-4 py-3.5 font-display text-lg font-bold uppercase tracking-tight text-[#1C1210] zine-shadow-sm transition-colors hover:bg-[#F7E072]"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className="h-3 w-3 border border-[#1C1210]"
                      style={{ backgroundColor: link.dot }}
                    />
                    {link.label}
                  </span>
                  <span className="font-hand text-xl text-[#9E1B32]">0{idx + 1}</span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 border-2 border-[#1C1210] bg-[#1E4BFF] px-5 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#FBF7EE] zine-shadow"
              >
                <Sparkles className="h-4 w-4 text-[#F7E072]" />
                Let&apos;s Work Together
              </a>
            </nav>
          </div>

          <div className="border-t-2 border-[#1C1210] pt-4 text-xs">
            <p className="font-bold uppercase tracking-[0.18em] text-[#9E1B32]">Direct Email</p>
            <a
              href={`mailto:${STUDIO_CONFIG.email}`}
              className="mt-1 block break-all font-semibold text-[#1C1210]"
            >
              {STUDIO_CONFIG.email}
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
