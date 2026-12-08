import React from 'react';
import { TESTIMONIALS_CONTENT } from '../data/site';
import { Reveal } from './Reveal';

const STAGGER_OFFSETS = ['lg:mt-0', 'lg:mt-10', 'lg:mt-20'];

export const Testimonials: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-[#F4EFE6] text-[#14110F] py-[72px] sm:py-[120px] lg:py-[156px] border-t border-[#DDD5C6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl pb-12 sm:pb-16">
            <p className="eyebrow-label text-[#7A5714] mb-4">
              {TESTIMONIALS_CONTENT.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-light leading-[1.08] text-[#14110F]">
              {TESTIMONIALS_CONTENT.heading}{' '}
              <em className="italic font-normal text-[#7A5714]">
                {TESTIMONIALS_CONTENT.headingEmphasis}
              </em>
            </h2>
          </div>
        </Reveal>

        {/* Staggered Vertical Offsets on Desktop, Stacked on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {TESTIMONIALS_CONTENT.items.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={idx * 100}
              className={STAGGER_OFFSETS[idx] ?? ''}
            >
              <article className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-[2px] p-6 sm:p-8 transition-shadow duration-200 hover:shadow-md">
                <div className="border-b border-[#DDD5C6] pb-3 mb-6">
                  <span className="eyebrow-label text-[#A4492B]">
                    {item.tag}
                  </span>
                </div>

                <blockquote className="font-display text-xl sm:text-[1.4rem] leading-[1.4] text-[#14110F] font-normal">
                  “{item.quote}”
                </blockquote>

                <footer className="mt-6 pt-4 border-t border-[#DDD5C6]">
                  <cite className="not-italic text-sm text-[#4A4540]">
                    — {item.attribution}
                  </cite>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
