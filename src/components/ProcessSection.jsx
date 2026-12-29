import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STEPS[activeStep];

  return (
    <section
      id="process"
      className="relative border-b border-[#DCCBB8] bg-[#302019] py-24 text-[#F5EFE6] md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-12">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#DCCBB8]/25 pb-4 text-[11px] uppercase tracking-[0.26em] text-[#DCCBB8]">
            <span>05 / My Creative Process</span>
            <span className="text-[#B98558]">Calm · Collaborative · Structured</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Header + Step Selector */}
          <div className="lg:col-span-6">
            <Reveal>
              <h2 className="font-serif text-[clamp(2.5rem,4.8vw,4.3rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#F5EFE6]">
                A thoughtful rhythm from{' '}
                <span className="italic text-[#B98558]">idea</span> to grid.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-[1.8] text-[#DCCBB8]/80">
                Click any phase below to see how we move calmly from first conversation to
                publish-ready social media creatives.
              </p>
            </Reveal>

            <div className="mt-10 border-t border-[#DCCBB8]/25">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`group flex w-full items-center justify-between gap-4 border-b border-[#DCCBB8]/25 py-6 text-left transition-all duration-300 ${
                      isActive ? 'pl-3 text-[#F5EFE6]' : 'text-[#DCCBB8]/65 hover:text-[#F5EFE6]'
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-sans text-xs tracking-[0.24em] transition-colors ${
                          isActive ? 'text-[#B98558]' : 'text-[#DCCBB8]/45'
                        }`}
                      >
                        {step.number}
                      </span>
                      <div>
                        <p className="font-serif text-2xl font-normal md:text-3xl">
                          {step.title}
                        </p>
                        <p className="mt-1 text-xs tracking-[0.06em] text-[#DCCBB8]/60">
                          {step.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'translate-x-0 text-[#B98558] opacity-100'
                          : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Detail Panel */}
          <div className="lg:col-span-6 lg:pl-10">
            <div className="relative overflow-hidden border border-[#DCCBB8]/30 bg-[#3A271E] p-8 md:p-12">
              {/* Background oversized index */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 right-5 select-none font-serif text-[9rem] font-light leading-none text-[#F5EFE6]/[0.06] md:text-[11rem]"
              >
                {current.number}
              </span>

              <div className="relative">
                <div className="flex items-center justify-between border-b border-[#DCCBB8]/20 pb-4">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#B98558]">
                    Phase {current.number} of 04
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#DCCBB8]/80">
                    <Clock className="h-3.5 w-3.5 text-[#B98558]" />
                    {current.duration}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mt-5 h-px w-full bg-[#DCCBB8]/20">
                  <div
                    className="h-full bg-[#B98558] transition-all duration-500 ease-out"
                    style={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
                  />
                </div>

                <h3
                  key={current.number}
                  className="animate-hero-rise mt-8 font-serif text-4xl font-normal italic leading-tight text-[#F5EFE6] md:text-[42px]"
                >
                  {current.number} — {current.title}
                </h3>

                <p className="mt-5 text-[15px] leading-[1.85] text-[#DCCBB8]/90">
                  {current.description}
                </p>

                <div className="mt-9 border-t border-[#DCCBB8]/20 pt-6">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#B98558]">
                    What You Receive
                  </p>
                  <ul className="mt-4 space-y-3">
                    {current.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-[#F5EFE6]/90"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B98558]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Step Navigation Controls */}
                <div className="mt-10 flex items-center justify-between pt-4 border-t border-[#DCCBB8]/15">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStep((prev) =>
                        prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1
                      )
                    }
                    className="text-[11px] uppercase tracking-[0.22em] text-[#DCCBB8]/70 transition-colors hover:text-[#F5EFE6]"
                  >
                    ← Previous
                  </button>
                  <div className="flex items-center gap-2">
                    {PROCESS_STEPS.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        aria-label={`View step 0${idx + 1}`}
                        className={`h-1.5 transition-all duration-300 ${
                          idx === activeStep ? 'w-7 bg-[#B98558]' : 'w-1.5 bg-[#DCCBB8]/35'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length)
                    }
                    className="text-[11px] uppercase tracking-[0.22em] text-[#B98558] transition-colors hover:text-[#F5EFE6]"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
