import { useEffect, useState } from 'react';

export function Preloader() {
  const [phase, setPhase] = useState('visible'); // visible | exiting | done

  useEffect(() => {
    const exitTimer = setTimeout(() => setPhase('exiting'), 950);
    const doneTimer = setTimeout(() => setPhase('done'), 1650);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#302019] text-[#F5EFE6] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'exiting' ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="flex flex-col items-center gap-4 px-6 text-center">
        <span className="text-[10px] uppercase tracking-[0.38em] text-[#DCCBB8]/75">
          Portfolio &amp; Visual Studio
        </span>
        <div className="overflow-hidden">
          <p className="font-serif text-4xl font-light italic tracking-tight text-[#F5EFE6] sm:text-5xl animate-hero-rise">
            Bhavika Creative Studio
          </p>
        </div>
        <div className="mt-2 h-px w-24 overflow-hidden bg-[#DCCBB8]/25">
          <div className="h-full w-full origin-left bg-[#B98558] transition-transform duration-700" />
        </div>
      </div>
    </div>
  );
}
