import React, { useEffect, useRef, useState } from 'react';
import { PHASES_CONTENT } from '../data/site';
import { SiteplanSVG } from './SiteplanSVG';
import { Reveal } from './Reveal';

export const Phases: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute('data-phase-index');
            if (idxAttr !== null) {
              setActiveIndex(Number(idxAttr));
            }
          }
        }
      },
      {
        rootMargin: '-38% 0px -42% 0px',
        threshold: 0.1,
      }
    );

    stepRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const currentStep = PHASES_CONTENT.steps[activeIndex] ?? PHASES_CONTENT.steps[0];

  return (
    <section
      id="phases"
      className="scroll-mt-24 bg-[#FBF8F2] text-[#14110F] py-[72px] sm:py-[120px] lg:py-[160px] border-t border-[#DDD5C6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-3xl pb-10 sm:pb-14 border-b border-[#DDD5C6]">
            <p className="eyebrow-label text-[#7A5714] mb-4">
              {PHASES_CONTENT.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-light leading-[1.08] text-[#14110F]">
              {PHASES_CONTENT.heading}{' '}
              <em className="italic font-normal text-[#7A5714]">
                {PHASES_CONTENT.headingEmphasis}
              </em>
            </h2>
            <p className="mt-5 eyebrow-label text-[#A4492B]">
              {PHASES_CONTENT.clientConfirmNote}
            </p>
          </div>
        </Reveal>

        {/* Desktop Sticky Split / Mobile Vertical Stepper */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Siteplan on Desktop; static architectural reference on Mobile */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <SiteplanSVG
              variant="interactive"
              activeZone={currentStep.highlightZone}
            />
          </div>

          {/* Right Ruled Steps */}
          <div className="lg:col-span-6 divide-y divide-[#DDD5C6] border-t border-b border-[#DDD5C6]">
            {PHASES_CONTENT.steps.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={step.number}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-phase-index={idx}
                  className="py-8 sm:py-12"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className="w-full text-left cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`eyebrow-label transition-colors duration-200 ${
                          isActive ? 'text-[#A4492B]' : 'text-[#7A5714]'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className="eyebrow-label text-[#4A4540]">
                        {isActive ? 'ACTIVE VIEW' : 'SELECT STEP'}
                      </span>
                    </div>

                    <h3
                      className={`mt-3 font-display text-2xl sm:text-3xl font-normal transition-colors duration-200 ${
                        isActive ? 'text-[#12332B]' : 'text-[#14110F]/75 group-hover:text-[#14110F]'
                      }`}
                    >
                      {step.title}
                    </h3>

                    <p className="mt-3 text-base sm:text-[17px] text-[#14110F] leading-[1.6]">
                      {step.summary}
                    </p>

                    <p className="mt-2.5 text-sm sm:text-base text-[#4A4540] leading-[1.65]">
                      {step.detail}
                    </p>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
