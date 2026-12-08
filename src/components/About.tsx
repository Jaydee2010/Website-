import React, { useEffect, useRef, useState } from 'react';
import { ABOUT_CONTENT } from '../data/site';
import { IMAGES } from '../data/images';
import { ProjectImage } from './ProjectImage';
import { Reveal } from './Reveal';
import { useIsTouch } from '../hooks/useIsTouch';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [parallaxY, setParallaxY] = useState(0);
  const isTouch = useIsTouch();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (isTouch || reducedMotion) {
      setParallaxY(0);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const centerProgress = (rect.top + rect.height / 2 - viewportH / 2) / viewportH;
      const clamped = Math.max(-1, Math.min(1, centerProgress));
      setParallaxY(clamped * -18);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isTouch, reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="scroll-mt-24 bg-[#F4EFE6] text-[#14110F] py-[72px] sm:py-[120px] lg:py-[156px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrow Left Editorial Column */}
          <div className="lg:col-span-5 lg:pt-8">
            <Reveal>
              <p className="eyebrow-label text-[#7A5714] mb-5">
                {ABOUT_CONTENT.eyebrow}
              </p>
              <h2 className="sr-only">About Arievegold Concept</h2>
              <p className="font-display text-2xl sm:text-[2rem] leading-[1.24] text-[#14110F] font-normal">
                {ABOUT_CONTENT.leadSentence}
              </p>
            </Reveal>

            <Reveal delayMs={100}>
              <div className="mt-8 pt-6 border-t border-[#DDD5C6]">
                <p className="text-[#4A4540] text-base sm:text-[17px] leading-[1.65] max-w-md">
                  {ABOUT_CONTENT.supportingCopy}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Tall 4:5 Image Offset to the Right */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delayMs={140}>
              <figure>
                <div className="overflow-hidden rounded-[2px] border border-[#DDD5C6] aspect-[4/5] bg-[#12332B]">
                  <ProjectImage
                    asset={IMAGES.aboutCompound}
                    style={
                      isTouch || reducedMotion
                        ? undefined
                        : {
                            transform: `translate3d(0, ${parallaxY}px, 0) scale(1.06)`,
                            transition: 'transform 80ms linear',
                          }
                    }
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between border-b border-[#DDD5C6] pb-2">
                  <span className="eyebrow-label text-[#4A4540]">
                    {IMAGES.aboutCompound.caption}
                  </span>
                  <span className="eyebrow-label text-[#7A5714]">
                    FCT, ABUJA
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
