import React from 'react';
import {
  CONTACT_CONTENT,
  FOOTER_CONTENT,
  NAV_ITEMS,
  SERVICES_CONTENT,
} from '../data/site';

interface FooterProps {
  footerRef: React.RefObject<HTMLElement | null>;
}

export const Footer: React.FC<FooterProps> = ({ footerRef }) => {
  return (
    <footer
      ref={footerRef}
      className="bg-[#12332B] text-[#DDD5C6] border-t border-[#DDD5C6]/20 pt-14 sm:pt-16 pb-24 sm:pb-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#DDD5C6]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-display text-2xl text-[#F4EFE6] font-normal"
            >
              {FOOTER_CONTENT.brand}
            </a>
            <p className="mt-3 text-sm text-[#DDD5C6]/80 max-w-xs leading-[1.65]">
              {FOOTER_CONTENT.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="eyebrow-label text-[#D4AE68] mb-4">Quick Links</h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline text-[#DDD5C6] hover:text-[#F4EFE6] py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="eyebrow-label text-[#D4AE68] mb-4">Services</h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_CONTENT.items.map((service) => (
                <li key={service.number}>
                  <a
                    href="#services"
                    className="link-underline text-[#DDD5C6] hover:text-[#F4EFE6] py-0.5"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h2 className="eyebrow-label text-[#D4AE68] mb-4">Contact</h2>
            <ul className="space-y-2.5 text-sm">
              <li className="text-[#DDD5C6]">{CONTACT_CONTENT.address}</li>
              <li>
                <a
                  href={CONTACT_CONTENT.phoneHref}
                  className="link-underline text-[#F4EFE6] tabular-nums"
                >
                  {CONTACT_CONTENT.phoneDisplay}
                </a>
              </li>
              <li className="text-[#DDD5C6]/80">{CONTACT_CONTENT.email}</li>
            </ul>

            <h2 className="eyebrow-label text-[#D4AE68] mt-6 mb-3">Social</h2>
            <ul className="flex flex-wrap items-center gap-4 text-sm">
              {FOOTER_CONTENT.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="link-underline text-[#DDD5C6] hover:text-[#F4EFE6]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#DDD5C6]/75">
          <p>{FOOTER_CONTENT.copyright}</p>
          <p className="eyebrow-label text-[#D4AE68]">FCT, ABUJA · NIGERIA</p>
        </div>
      </div>
    </footer>
  );
};
