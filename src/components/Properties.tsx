import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROPERTIES, PropertyUnit } from '../data/properties';
import { IMAGES } from '../data/images';
import { ProjectImage } from './ProjectImage';
import { Reveal } from './Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface PropertiesProps {
  onSelectUnit: (unitValue: string) => void;
}

export const Properties: React.FC<PropertiesProps> = ({ onSelectUnit }) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  // Desktop mouse drag-to-scroll state
  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });
  const [isDragging, setIsDragging] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 2) {
      setScrollProgress(1);
      setCanPrev(false);
      setCanNext(false);
      return;
    }
    const current = el.scrollLeft;
    setScrollProgress(Math.min(1, Math.max(0, current / maxScroll)));
    setCanPrev(current > 8);
    setCanNext(current < maxScroll - 8);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;
    const onResize = () => updateScrollState();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [updateScrollState]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-property-card]');
    const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth * 0.75;
    el.scrollBy({
      left: direction * step,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByCard(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByCard(-1);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = x - dragState.current.startX;
    if (Math.abs(walk) > 4) {
      dragState.current.moved = true;
    }
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const endDrag = () => {
    dragState.current.isDown = false;
    setIsDragging(false);
  };

  const handleCardAction = (unit: PropertyUnit) => {
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    onSelectUnit(unit.bookingOptionValue);
  };

  return (
    <section
      id="properties"
      className="scroll-mt-24 bg-[#F4EFE6] text-[#14110F] py-[72px] sm:py-[120px] lg:py-[156px] border-t border-[#DDD5C6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Visible Carousel Controls */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 sm:pb-14">
            <div className="max-w-2xl">
              <p className="eyebrow-label text-[#7A5714] mb-4">
                REF. AC-03B · AVAILABLE DEVELOPMENTS
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-light leading-[1.08] text-[#14110F]">
                Residences and{' '}
                <em className="italic font-normal text-[#7A5714]">
                  serviced plots
                </em>{' '}
                open for viewing
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Previous property"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#DDD5C6] bg-[#FBF8F2] text-[#14110F] rounded-[2px] transition-colors duration-200 hover:border-[#12332B] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Next property"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#DDD5C6] bg-[#FBF8F2] text-[#14110F] rounded-[2px] transition-colors duration-200 hover:border-[#12332B] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Draggable Carousel with Scroll-Snap */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Available properties in FCT, Abuja"
          onScroll={updateScrollState}
          onKeyDown={handleKeyDown}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          className={`no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 -mx-5 px-5 sm:mx-0 sm:px-0 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {PROPERTIES.map((unit, idx) => (
            <Reveal
              key={unit.id}
              delayMs={idx * 90}
              as="article"
              className="shrink-0 w-[82vw] sm:w-[420px] lg:w-[460px] snap-start"
            >
              <div
                data-property-card
                className="group h-full flex flex-col justify-between bg-[#FBF8F2] border border-[#DDD5C6] rounded-[2px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-lg"
              >
                <div>
                  {/* Varied Aspect Ratio Architectural Crop */}
                  <div
                    className={`overflow-hidden border-b border-[#DDD5C6] bg-[#12332B] ${unit.cropClass}`}
                  >
                    <ProjectImage
                      asset={IMAGES[unit.imageKey]}
                      imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Card Header & Unboxed Metadata */}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-2 eyebrow-label text-[#4A4540]">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#A4492B]" aria-hidden="true" />
                      <span>{unit.refCode}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#7A5714] truncate">{unit.neighbourhood}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl sm:text-[1.65rem] font-normal leading-[1.2] text-[#14110F]">
                      {unit.title}
                    </h3>

                    <p className="mt-2 font-display text-lg text-[#7A5714] tabular-nums">
                      {unit.price}
                    </p>

                    {/* Architectural Title-Block Spec Strip */}
                    <dl className="mt-6 border-t border-l border-[#DDD5C6] grid grid-cols-2">
                      {unit.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="border-r border-b border-[#DDD5C6] px-3 py-2.5"
                        >
                          <dt className="eyebrow-label text-[#4A4540]">
                            {spec.label}
                          </dt>
                          <dd className="mt-0.5 text-sm font-medium text-[#14110F] tabular-nums">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                {/* Card CTA Footer */}
                <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                  <button
                    type="button"
                    onClick={() => handleCardAction(unit)}
                    className="w-full inline-flex items-center justify-between border border-[#12332B] bg-transparent hover:bg-[#12332B] text-[#12332B] hover:text-[#F4EFE6] font-medium text-sm px-4 py-3 min-h-[44px] rounded-[2px] transition-colors duration-200 cursor-pointer"
                  >
                    <span>{unit.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Progress Line Beneath Carousel */}
        <div className="mt-4 flex items-center justify-between gap-6">
          <div
            aria-hidden="true"
            className="flex-1 h-[2px] bg-[#DDD5C6] overflow-hidden"
          >
            <div
              className="h-full bg-[#B8893B] origin-left transition-transform duration-150"
              style={{ transform: `scaleX(${Math.max(0.22, scrollProgress)})` }}
            />
          </div>
          <span className="eyebrow-label text-[#4A4540] whitespace-nowrap">
            DRAG OR USE ARROWS
          </span>
        </div>
      </div>
    </section>
  );
};
