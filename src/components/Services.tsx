import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES_CONTENT } from '../data/site';
import { Reveal } from './Reveal';

interface ServicesProps {
  onServiceSelect: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onServiceSelect }) => {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-[#FBF8F2] text-[#14110F] py-[72px] sm:py-[120px] lg:py-[156px] border-t border-[#DDD5C6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 sm:pb-14 border-b border-[#DDD5C6]">
            <div className="lg:col-span-4">
              <p className="eyebrow-label text-[#7A5714]">
                {SERVICES_CONTENT.eyebrow}
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-display text-3xl sm:text-5xl font-light leading-[1.08] text-[#14110F]">
                {SERVICES_CONTENT.heading}{' '}
                <em className="italic font-normal text-[#7A5714]">
                  {SERVICES_CONTENT.headingEmphasis}
                </em>
              </h2>
            </div>
          </div>
        </Reveal>

        {/* Numbered Editorial List (hairlines + hover indent + arrow slide) */}
        <ol className="divide-y divide-[#DDD5C6] border-b border-[#DDD5C6]">
          {SERVICES_CONTENT.items.map((service, idx) => (
            <li key={service.number}>
              <Reveal delayMs={idx * 80}>
                <button
                  type="button"
                  onClick={onServiceSelect}
                  className="group w-full text-left py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-baseline cursor-pointer transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-2 focus-visible:translate-x-2"
                >
                  <span className="md:col-span-2 font-display text-4xl sm:text-5xl font-light text-[#7A5714] tabular-nums">
                    {service.number}
                  </span>

                  <span className="md:col-span-4 font-display text-2xl sm:text-[1.75rem] font-normal text-[#14110F] leading-snug">
                    {service.title}
                  </span>

                  <span className="md:col-span-5 text-[#4A4540] text-base sm:text-[17px] leading-[1.6]">
                    {service.description}
                  </span>

                  <span className="md:col-span-1 flex md:justify-end items-center text-[#A4492B] opacity-60 group-hover:opacity-100 transition-all duration-200">
                    <ArrowRight
                      className="w-5 h-5 -translate-x-2 group-hover:translate-x-0 transition-transform duration-200"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
