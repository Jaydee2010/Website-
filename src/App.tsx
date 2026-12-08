import React, { useEffect, useRef, useState } from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Properties } from './components/Properties';
import { Phases } from './components/Phases';
import { WhyUs } from './components/WhyUs';
import { Testimonials } from './components/Testimonials';
import { BookingForm } from './components/BookingForm';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppFab } from './components/WhatsAppFab';
import { BOOKING_UNIT_OPTIONS } from './data/properties';

export default function App() {
  const [selectedUnit, setSelectedUnit] = useState<string>(BOOKING_UNIT_OPTIONS[0]);
  const [hideFab, setHideFab] = useState(false);

  const submitAreaRef = useRef<HTMLDivElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookClick = () => {
    scrollToSection('booking');
  };

  const handleSelectUnitAndBook = (unitValue: string) => {
    setSelectedUnit(unitValue);
    scrollToSection('booking');
  };

  // Hide WhatsApp FAB whenever booking submit buttons or footer are in view
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    let formVisible = false;
    let footerVisible = false;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === submitAreaRef.current) {
            formVisible = entry.isIntersecting;
          }
          if (entry.target === footerRef.current) {
            footerVisible = entry.isIntersecting;
          }
        }
        setHideFab(formVisible || footerVisible);
      },
      { threshold: 0.05 }
    );

    if (submitAreaRef.current) observer.observe(submitAreaRef.current);
    if (footerRef.current) observer.observe(footerRef.current);

    return () => observer.disconnect();
  }, []);

  // Dev-only check listing any unresolved [PLACEHOLDER] strings in rendered DOM
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const timer = window.setTimeout(() => {
      const text = document.body.innerText || '';
      const matches = text.match(/\[[^\]]+\]/g);
      if (matches && matches.length > 0) {
        const unique = Array.from(new Set(matches));
        console.warn(
          '[Arievegold Launch Checklist] Unresolved bracketed placeholders detected in DOM:',
          unique
        );
      }
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EFE6] text-[#14110F]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Nav onBookClick={handleBookClick} />

      <main id="main-content" className="flex-1">
        <Hero
          onBookClick={handleBookClick}
          onExploreClick={() => scrollToSection('properties')}
        />
        <About />
        <Services onServiceSelect={handleBookClick} />
        <Properties onSelectUnit={handleSelectUnitAndBook} />
        <Phases />
        <WhyUs />
        <Testimonials />
        <BookingForm
          selectedUnit={selectedUnit}
          onUnitChange={setSelectedUnit}
          submitAreaRef={submitAreaRef}
        />
        <Contact />
      </main>

      <Footer footerRef={footerRef} />
      <WhatsAppFab hidden={hideFab} />
    </div>
  );
}
