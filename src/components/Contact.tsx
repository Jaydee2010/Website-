import React from 'react';
import { CONTACT_CONTENT } from '../data/site';
import { SiteplanSVG } from './SiteplanSVG';
import { Reveal } from './Reveal';

export const Contact: React.FC = () => {
  const hasRealMapUrl = CONTACT_CONTENT.mapEmbedUrl.startsWith('https://');

  return (
    <section
      id="contact"
      className="scroll-mt-24 relative bg-[#12332B] text-[#F4EFE6] py-[72px] sm:py-[120px] lg:py-[156px] overflow-hidden"
    >
      {/* Faint SiteplanSVG Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-end opacity-65 pointer-events-none"
      >
        <SiteplanSVG
          variant="ambient"
          className="w-full max-w-4xl h-auto translate-x-12"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow-label text-[#D4AE68] mb-4">
                {CONTACT_CONTENT.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-light leading-[1.08] text-[#F4EFE6]">
                {CONTACT_CONTENT.heading}{' '}
                <em className="italic font-normal text-[#D4AE68]">
                  {CONTACT_CONTENT.headingEmphasis}
                </em>
              </h2>
            </Reveal>

            <Reveal delayMs={100}>
              <dl className="mt-10 border-t border-[#DDD5C6]/20 divide-y divide-[#DDD5C6]/20">
                <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 eyebrow-label text-[#D4AE68]">
                    OFFICE ADDRESS
                  </dt>
                  <dd className="sm:col-span-8 text-base text-[#F4EFE6]">
                    {CONTACT_CONTENT.address}
                  </dd>
                </div>

                <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 eyebrow-label text-[#D4AE68]">
                    TELEPHONE / WHATSAPP
                  </dt>
                  <dd className="sm:col-span-8 text-base text-[#F4EFE6] tabular-nums">
                    <a
                      href={CONTACT_CONTENT.phoneHref}
                      className="link-underline hover:text-[#D4AE68] transition-colors"
                    >
                      {CONTACT_CONTENT.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 eyebrow-label text-[#D4AE68]">
                    EMAIL
                  </dt>
                  <dd className="sm:col-span-8 text-base text-[#DDD5C6]">
                    {CONTACT_CONTENT.email}
                  </dd>
                </div>

                <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 eyebrow-label text-[#D4AE68]">
                    INSPECTION HOURS
                  </dt>
                  <dd className="sm:col-span-8 text-base text-[#DDD5C6]">
                    {CONTACT_CONTENT.hours}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Map Frame or Labelled Placeholder */}
          <div className="lg:col-span-6">
            <Reveal delayMs={140}>
              <div className="border border-[#DDD5C6]/25 bg-[#12332B]/90 rounded-[2px] p-4 sm:p-5">
                <div className="flex items-center justify-between border-b border-[#DDD5C6]/15 pb-3 mb-4">
                  <span className="eyebrow-label text-[#D4AE68]">
                    LOCATION MAP · FCT, ABUJA
                  </span>
                  <span className="eyebrow-label text-[#DDD5C6]/75 tabular-nums">
                    NG · FCT
                  </span>
                </div>

                {hasRealMapUrl ? (
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[#DDD5C6]/20">
                    <iframe
                      title="Arievegold Concept Abuja Location Map"
                      src={CONTACT_CONTENT.mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] w-full border border-dashed border-[#D4AE68]/45 rounded-[2px] flex flex-col items-center justify-center p-6 text-center bg-[#14110F]/25">
                    <p className="eyebrow-label text-[#D4AE68]">
                      MAP EMBED PENDING
                    </p>
                    <p className="mt-3 text-sm sm:text-base text-[#F4EFE6] max-w-sm">
                      {CONTACT_CONTENT.mapEmbedUrl}
                    </p>
                    <p className="mt-2 text-xs text-[#DDD5C6]/75 max-w-xs">
                      Supply a verified Google Maps embed URL in site configuration to render the interactive map lazily.
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
