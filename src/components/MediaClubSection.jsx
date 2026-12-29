import { Maximize2, CheckCircle2, Sparkles } from 'lucide-react';
import { MEDIA_CLUB_PROJECTS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function MediaClubSection({ onOpenLightbox }) {
  const [p1, p2, p3, p4] = MEDIA_CLUB_PROJECTS;

  const openProject = (proj) => {
    onOpenLightbox({
      title: proj.title,
      badge: `Selected Media Club Work · ${proj.eventTag}`,
      subtitle: proj.subtitle,
      image: proj.image,
      description: proj.description,
      roleNote: proj.roleNote,
      honestyNote: proj.honestyNote,
      accentBg: proj.accentBg,
      accentText: proj.accentText,
      kind: 'photo',
    });
  };

  return (
    <section
      id="selected-work"
      className="relative overflow-hidden border-b-2 border-[#1C1210] bg-[#1C1210] py-20 text-[#FBF7EE] dot-grid-light md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Bold Section Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b-2 border-[#FBF7EE]/20 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 border-2 border-[#1C1210] bg-[#F7E072] px-3.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#1C1210] -rotate-1">
                  <Sparkles className="h-3.5 w-3.5 text-[#9E1B32]" />
                  Selected Media Club Work
                </span>
                <span className="font-hand text-2xl text-[#F4A7C1]">
                  real campus creatives!
                </span>
              </div>

              <h2 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-semibold uppercase leading-[0.98] tracking-[-0.025em] text-[#FBF7EE]">
                REAL WORK.{' '}
                <span className="font-serif text-[1.12em] font-normal italic lowercase text-[#F7E072]">
                  medi-caps
                </span>{' '}
                <span className="text-[#F4A7C1]">media club.</span>
              </h2>
            </div>

            <div className="max-w-md border-l-4 border-[#1E4BFF] bg-[#2B1D1A] p-4 text-sm leading-relaxed text-[#FBF7EE]/85">
              <p className="font-semibold text-[#F7E072]">Honest Role Note:</p>
              <p className="mt-1">
                As Head of Media Club, my role focuses on{' '}
                <strong>content ideation, event coordination, and creative direction</strong>{' '}
                alongside our student design team. These are exact uploaded club creatives—not
                replaced or recreated with AI.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Asymmetrical Editorial Magazine Gallery */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* PROJECT 1 — Large Hero Feature (7 cols) */}
          <Reveal className="lg:col-span-7">
            <article className="group relative border-2 border-[#FBF7EE] bg-[#9E1B32] p-4 text-[#FBF7EE] sm:p-6 zine-shadow-yellow transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="bg-[#F7E072] px-2.5 py-1 font-display text-xs font-extrabold text-[#1C1210]">
                    {p1.index}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7E072]">
                    {p1.eventTag}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openProject(p1)}
                  className="inline-flex items-center gap-1.5 border border-[#FBF7EE] bg-[#1C1210] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FBF7EE] hover:bg-[#F7E072] hover:text-[#1C1210] transition-colors"
                >
                  <Maximize2 className="h-3 w-3" />
                  Enlarge
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <button
                  type="button"
                  onClick={() => openProject(p1)}
                  className="relative block overflow-hidden border-2 border-[#1C1210] bg-[#1C1210] md:col-span-7"
                >
                  <img
                    src={p1.image}
                    alt={p1.title}
                    className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <div className="md:col-span-5">
                  <h3 className="font-serif text-3xl font-normal italic leading-[1.08] text-[#FBF7EE] sm:text-4xl">
                    {p1.title}
                  </h3>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F7E072]">
                    {p1.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-[1.7] text-[#FBF7EE]/90">
                    {p1.description}
                  </p>
                  <div className="mt-5 flex items-start gap-2 border-t border-[#FBF7EE]/25 pt-4 text-xs text-[#F7E072]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{p1.roleNote}</span>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* PROJECT 2 — Vertical Butter Yellow Feature (5 cols) */}
          <Reveal delay={100} className="lg:col-span-5 lg:mt-10">
            <article className="group relative flex h-full flex-col justify-between border-2 border-[#1C1210] bg-[#F7E072] p-4 text-[#1C1210] sm:p-6 zine-shadow-blue transition-transform duration-300 hover:-translate-y-1">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="bg-[#1C1210] px-2.5 py-1 font-display text-xs font-extrabold text-[#F7E072]">
                      {p2.index}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9E1B32]">
                      {p2.eventTag}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openProject(p2)}
                    className="inline-flex items-center gap-1 border-2 border-[#1C1210] bg-[#FBF7EE] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider hover:bg-[#1E4BFF] hover:text-[#FBF7EE] transition-colors"
                  >
                    <Maximize2 className="h-3 w-3" />
                    View
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => openProject(p2)}
                  className="block w-full overflow-hidden border-2 border-[#1C1210] bg-[#FBF7EE]"
                >
                  <img
                    src={p2.image}
                    alt={p2.title}
                    className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
              </div>

              <div className="mt-5">
                <h3 className="font-serif text-3xl italic leading-tight text-[#1C1210]">
                  {p2.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#1C1210]/80">
                  {p2.description}
                </p>
                <p className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#9E1B32]">
                  {p2.roleNote}
                </p>
              </div>
            </article>
          </Reveal>

          {/* PROJECT 3 — Pink-Accented Dark Editorial Spread (5 cols) */}
          <Reveal delay={120} className="lg:col-span-5">
            <article className="group relative flex h-full flex-col justify-between border-2 border-[#F4A7C1] bg-[#281A17] p-4 text-[#FBF7EE] sm:p-6 zine-shadow-cherry transition-transform duration-300 hover:-translate-y-1">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="bg-[#F4A7C1] px-2.5 py-1 font-display text-xs font-extrabold text-[#1C1210]">
                      {p3.index}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4A7C1]">
                      {p3.eventTag}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openProject(p3)}
                    className="inline-flex items-center gap-1 border border-[#F4A7C1] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F4A7C1] hover:bg-[#F4A7C1] hover:text-[#1C1210] transition-colors"
                  >
                    <Maximize2 className="h-3 w-3" />
                    View
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => openProject(p3)}
                  className="block w-full overflow-hidden border-2 border-[#F4A7C1]/70 bg-[#1C1210]"
                >
                  <img
                    src={p3.image}
                    alt={p3.title}
                    className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
              </div>

              <div className="mt-5">
                <h3 className="font-serif text-3xl italic leading-tight text-[#FBF7EE]">
                  {p3.title}
                </h3>
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4A7C1]">
                  {p3.subtitle}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#FBF7EE]/85">
                  {p3.description}
                </p>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F7E072]">
                  {p3.roleNote}
                </p>
              </div>
            </article>
          </Reveal>

          {/* PROJECT 4 — Electric Blue Wide Recruitment Feature (7 cols) */}
          <Reveal delay={160} className="lg:col-span-7 lg:mt-8">
            <article className="group relative border-2 border-[#FBF7EE] bg-[#1E4BFF] p-4 text-[#FBF7EE] sm:p-6 zine-shadow-yellow transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="bg-[#FBF7EE] px-2.5 py-1 font-display text-xs font-extrabold text-[#1E4BFF]">
                    {p4.index}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7E072]">
                    {p4.eventTag}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openProject(p4)}
                  className="inline-flex items-center gap-1.5 border border-[#FBF7EE] bg-[#1C1210] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FBF7EE] hover:bg-[#F7E072] hover:text-[#1C1210] transition-colors"
                >
                  <Maximize2 className="h-3 w-3" />
                  Enlarge
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <button
                  type="button"
                  onClick={() => openProject(p4)}
                  className="relative block overflow-hidden border-2 border-[#1C1210] bg-[#1C1210] md:col-span-7"
                >
                  <img
                    src={p4.image}
                    alt={p4.title}
                    className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <div className="md:col-span-5">
                  <h3 className="font-serif text-3xl font-normal italic leading-[1.08] text-[#FBF7EE] sm:text-4xl">
                    {p4.title}
                  </h3>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F7E072]">
                    {p4.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-[1.7] text-[#FBF7EE]/92">
                    {p4.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {['Journalism', 'Video', 'PR', 'Design', 'Ideation', 'Social'].map((d) => (
                      <span
                        key={d}
                        className="border border-[#FBF7EE]/50 bg-[#1C1210]/35 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#F7E072]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-start gap-2 border-t border-[#FBF7EE]/30 pt-4 text-xs text-[#F7E072]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{p4.roleNote}</span>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        <p className="mt-12 text-center font-hand text-2xl text-[#F7E072]">
          ↑ Click any poster to view it enlarged at full clarity ↑
        </p>
      </div>
    </section>
  );
}
