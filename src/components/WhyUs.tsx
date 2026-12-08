import React from 'react';
import { WHY_US_CONTENT } from '../data/site';
import { Reveal } from './Reveal';

export const WhyUs: React.FC = () => {
  return (
    <section
      id="why-us"
      className="scroll-mt-24 bg-[#12332B] text-[#F4EFE6] py-[72px] sm:py-[120px] lg:py-[160px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Statement */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow-label text-[#D4AE68] mb-5">
                {WHY_US_CONTENT.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-light leading-[1.08] text-[#F4EFE6]">
                {WHY_US_CONTENT.heading}{' '}
                <em className="italic font-normal text-[#D4AE68]">
                  {WHY_US_CONTENT.headingEmphasis}
                </em>
              </h2>
              <p className="mt-6 text-[#DDD5C6] text-base sm:text-[17px] leading-[1.65] max-w-md">
                {WHY_US_CONTENT.statement}
              </p>
            </Reveal>
          </div>

          {/* Stacked Ruled Points on Right */}
          <div className="lg:col-span-7 border-t border-[#DDD5C6]/20 divide-y divide-[#DDD5C6]/20">
            {WHY_US_CONTENT.items.map((item, idx) => (
              <Reveal key={item.index} delayMs={idx * 90}>
                <div className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                  <div className="sm:col-span-2 eyebrow-label text-[#D4AE68] pt-1.5">
                    NO. {item.index}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-normal leading-[1.25] text-[#F4EFE6]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[#DDD5C6]/85 text-base leading-[1.65]">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
