import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT, StatSlot } from '../data/site';
import { IMAGES } from '../data/images';
import { ProjectImage } from './ProjectImage';
import { Magnetic } from './Magnetic';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

const StatDisplay: React.FC<{ stat: StatSlot }> = ({ stat }) => {
  const reducedMotion = useReducedMotion();
  const hasRealNumeric = typeof stat.numericValue === 'number' && !Number.isNaN(stat.numericValue);
  const [displayNum, setDisplayNum] = useState<number>(
    hasRealNumeric ? (reducedMotion ? stat.numericValue! : 0) : 0
  );

  useEffect(() => {
    if (!hasRealNumeric || reducedMotion) return;
    const target = stat.numericValue!;
    let frame = 0;
    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplayNum(Math.round(target * eased));
      if (elapsed < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [hasRealNumeric, stat.numericValue, reducedMotion]);

  return (
    <div className="py-5 sm:py-6 sm:px-6 first:pl-0 last:pr-0">
      <div className="eyebrow-label text-[#4A4540]">{stat.label}</div>
      <div className="mt-2 font-display text-2xl sm:text-3xl text-[#14110F] tabular-nums">
        {hasRealNumeric ? `${displayNum}${stat.suffix ?? ''}` : stat.value}
      </div>
    </div>
  );
};

export const Hero: React.FC<HeroProps> = ({ onBookClick, onExploreClick }) => {
  return (
    <section id="home" className="relative bg-[#12332B] text-[#F4EFE6] pt-16 sm:pt-20">
      {/* Full-Bleed Architectural Hero Frame */}
      <div className="relative min-h-[78vh] sm:min-h-[84vh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <ProjectImage
            asset={IMAGES.heroEstate}
            priority
            imgClassName="animate-hero-image"
          />
          {/* Single dark pine scrim for text legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(18, 51, 43, 0.94) 0%, rgba(18, 51, 43, 0.68) 45%, rgba(18, 51, 43, 0.30) 100%)',
            }}
          />
        </div>

        {/* Hero Copy Anchored Bottom-Left */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-24 pb-12 sm:pb-16">
          <p className="eyebrow-label text-[#D4AE68] mb-4 sm:mb-5">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1
            className="font-display font-light text-[#F4EFE6] max-w-5xl"
            style={{
              fontSize: 'clamp(2.5rem, 6.2vw, 6.5rem)',
              lineHeight: 1.04,
              letterSpacing: '-0.02em',
            }}
          >
            <span className="block overflow-hidden">
              <span
                className="animate-hero-line"
                style={{ animationDelay: '60ms' }}
              >
                {HERO_CONTENT.headlineLine1}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="animate-hero-line"
                style={{ animationDelay: '160ms' }}
              >
                {HERO_CONTENT.headlineLine2Prefix}
                <em className="italic font-normal text-[#D4AE68]">
                  {HERO_CONTENT.headlineLine2Emphasis}
                </em>
              </span>
            </span>
          </h1>

          <p className="animate-hero-sub mt-6 max-w-xl text-base sm:text-lg text-[#F4EFE6]/90 leading-[1.65]">
            {HERO_CONTENT.subheadline}
          </p>

          <div className="animate-hero-cta mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
            <Magnetic>
              <button
                type="button"
                onClick={onBookClick}
                className="group inline-flex items-center gap-3 bg-[#B8893B] hover:bg-[#D4AE68] active:scale-[0.98] text-[#14110F] font-medium text-sm sm:text-base px-6 py-3.5 min-h-[48px] rounded-[2px] transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={onExploreClick}
              className="link-underline inline-flex items-center text-sm sm:text-base font-medium text-[#F4EFE6] border border-[#DDD5C6]/45 hover:border-[#D4AE68] px-5 py-3.5 min-h-[48px] rounded-[2px] transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              {HERO_CONTENT.secondaryCta}
            </button>
          </div>
        </div>

        {/* Bottom Spec Ribbon */}
        <div className="relative z-10 border-t border-[#DDD5C6]/20 bg-[#12332B]/70">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
            <span className="eyebrow-label text-[#DDD5C6]/90">
              {HERO_CONTENT.ribbonText}
            </span>
            <span className="eyebrow-label text-[#D4AE68]">
              DIRECT SITE DESK · ABUJA
            </span>
          </div>
        </div>
      </div>

      {/* Below-the-fold Stat Strip (Placeholders remain plain bracketed text until verified numbers supplied) */}
      <div className="bg-[#FBF8F2] text-[#14110F] border-b border-[#DDD5C6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#DDD5C6]">
          {HERO_CONTENT.stats.map((stat) => (
            <StatDisplay key={stat.id} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
};
