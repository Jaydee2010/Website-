import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS } from '../data/site';
import { useScrollProgress } from '../hooks/useScrollProgress';

interface NavProps {
  onBookClick: () => void;
}

export const Nav: React.FC<NavProps> = ({ onBookClick }) => {
  const { progress, isScrolled } = useScrollProgress(80);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  // Body scroll lock & focus management for mobile drawer
  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus to close button on open
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [drawerOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      setDrawerOpen(false);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setDrawerOpen(false);
    }
  };

  return (
    <>
      {/* 2px Brass Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
      >
        <div
          className="h-full bg-[#B8893B] origin-left"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Top Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled
            ? 'bg-[#12332B]/92 backdrop-blur-md border-b border-[#DDD5C6]/15 shadow-sm py-3'
            : 'bg-[#12332B]/80 border-b border-[#DDD5C6]/10 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-8 animate-nav-down">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="font-display text-xl sm:text-2xl font-normal tracking-tight text-[#F4EFE6] whitespace-nowrap shrink-0"
          >
            Arievegold Concept
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm text-[#DDD5C6]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="link-underline hover:text-[#F4EFE6] transition-colors duration-200 whitespace-nowrap shrink-0 py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className="hidden sm:inline-flex items-center gap-2 bg-[#B8893B] hover:bg-[#D4AE68] active:scale-[0.98] text-[#14110F] font-medium text-sm px-4 py-2.5 min-h-[44px] rounded-[2px] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book Site Inspection</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F4EFE6] border border-[#DDD5C6]/25 rounded-[2px] hover:border-[#D4AE68] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Pine Drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-[#12332B] text-[#F4EFE6] flex flex-col justify-between p-6 sm:p-10 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#DDD5C6]/15 pb-4">
            <span className="font-display text-xl text-[#F4EFE6]">
              Arievegold Concept
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 text-[#F4EFE6] border border-[#DDD5C6]/25 rounded-[2px] cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="my-auto py-8">
            <ul className="space-y-4">
              {NAV_ITEMS.map((item, idx) => (
                <li
                  key={item.href}
                  className="border-b border-[#DDD5C6]/12 pb-3"
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="flex items-baseline justify-between font-display text-3xl text-[#F4EFE6] hover:text-[#D4AE68] transition-colors py-1"
                  >
                    <span>{item.label}</span>
                    <span className="eyebrow-label text-[#D4AE68]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="pt-4 border-t border-[#DDD5C6]/15 space-y-4">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onBookClick();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#B8893B] text-[#14110F] font-medium text-base px-5 py-3.5 min-h-[48px] rounded-[2px] cursor-pointer"
            >
              <span>Book Site Inspection</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <p className="eyebrow-label text-[#DDD5C6]/75">
              FCT, ABUJA · +234 806 399 0094
            </p>
          </div>
        </div>
      )}
    </>
  );
};
