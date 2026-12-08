/**
 * Centralised business, copy, and contact configuration for Arievegold Concept.
 * All client-editable copy and [PLACEHOLDER] items are managed here.
 */

export const WHATSAPP_NUMBER = '2348063990094';
export const DISPLAY_PHONE = '0806 399 0094';
export const TEL_HREF = 'tel:+2348063990094';

export const WHATSAPP_DEFAULT_HREF =
  'https://wa.me/2348063990094?text=Good%20day%20Arievegold%20Concept%2C%20I%20saw%20your%20website%20and%20would%20like%20to%20book%20a%20site%20inspection%20%2F%20request%20details%20for%20your%20available%20properties%20in%20Abuja.';

export function buildWhatsAppHref(customMessage?: string): string {
  if (!customMessage) return WHATSAPP_DEFAULT_HREF;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMessage)}`;
}

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Properties', href: '#properties' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export interface StatSlot {
  id: string;
  label: string;
  value: string;
  /** Populate numericValue + suffix only when verified figures are supplied */
  numericValue?: number;
  suffix?: string;
}

export const HERO_CONTENT = {
  eyebrow: 'REF. AC-01 · FCT ABUJA',
  headlineLine1: 'Thoughtful Residential Estates',
  headlineLine2Prefix: 'Built for ',
  headlineLine2Emphasis: 'FCT, Abuja',
  subheadline:
    'Arievegold Concept presents active developments, transparent floor plans, and direct site inspection scheduling with our team in Abuja.',
  primaryCta: 'Book Site Inspection',
  secondaryCta: 'Explore Estates',
  ribbonText: 'Residential estates · Serviced plots · Diaspora advisory',
  stats: [
    {
      id: 'stat-1',
      label: 'Active Estates',
      value: '[STAT PLACEHOLDER]',
    },
    {
      id: 'stat-2',
      label: 'Surveyed Plots Delivered',
      value: '[STAT PLACEHOLDER]',
    },
    {
      id: 'stat-3',
      label: 'Inspection Turnaround',
      value: '[STAT PLACEHOLDER]',
    },
  ] as StatSlot[],
};

export const ABOUT_CONTENT = {
  eyebrow: 'REF. AC-02 · PRACTICE & GROUND',
  leadSentence:
    'Arievegold Concept is a property development firm serving FCT, Abuja, built around structured estate planning, verifiable documentation, and clear communication from first inquiry to site inspection.',
  supportingCopy:
    'Whether you are inspecting in person on a weekday morning or reviewing a plot remotely across time zones, every briefing follows the same sequence: survey boundaries, floor layouts, and direct conversation with the team executing the site.',
};

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export const SERVICES_CONTENT = {
  eyebrow: 'REF. AC-03 · SCOPE OF WORK',
  heading: 'Four core disciplines,',
  headingEmphasis: 'one site team',
  items: [
    {
      number: '01',
      title: 'Residential Estate Development',
      description: 'Purpose-built duplexes, terraces, and apartments across Abuja.',
    },
    {
      number: '02',
      title: 'Serviced Plot Acquisition',
      description: 'Surveyed land parcels with clear boundary layouts and inspection guidance.',
    },
    {
      number: '03',
      title: 'Architectural & Structural Delivery',
      description: 'End-to-end site execution with practical modern living specifications.',
    },
    {
      number: '04',
      title: 'Buyer & Diaspora Advisory',
      description: 'Direct virtual or in-person walkthroughs and documentation clarity via WhatsApp.',
    },
  ] as ServiceItem[],
};

export interface PhaseStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  highlightZone: 'inquiry' | 'documentation' | 'inspection' | 'decision';
}

export const PHASES_CONTENT = {
  eyebrow: 'REF. AC-04 · ACQUISITION SEQUENCE',
  heading: 'From first message',
  headingEmphasis: 'to site walk',
  clientConfirmNote:
    '[CONFIRM WITH CLIENT: list the exact title and document types offered]',
  steps: [
    {
      number: 'Phase 01',
      title: 'Inquiry',
      summary: 'Share your unit preference, timeline, and whether you are buying from Abuja or abroad.',
      detail:
        'Our desk responds directly on WhatsApp or phone with current availability, floor plans, and upcoming inspection windows.',
      highlightZone: 'inquiry',
    },
    {
      number: 'Phase 02',
      title: 'Documentation walkthrough',
      summary: 'Review the estate layout, survey boundaries, and supporting title records before any site visit.',
      detail:
        'We walk through each document in plain language so you and your representative know what to verify ahead of inspection.',
      highlightZone: 'documentation',
    },
    {
      number: 'Phase 03',
      title: 'Site inspection',
      summary: 'Walk the estate road, boundary beacons, and active build stages in person or on live video.',
      detail:
        'Scheduled morning or afternoon slots in FCT, Abuja, with live video walkthroughs arranged for diaspora buyers in any time zone.',
      highlightZone: 'inspection',
    },
    {
      number: 'Phase 04',
      title: 'Decision and next steps',
      summary: 'Select your specific unit or plot number and agree on clear milestone terms with our office.',
      detail:
        'Allocation, payment schedule, and handover communication stay with the same Arievegold Concept point of contact.',
      highlightZone: 'decision',
    },
  ] as PhaseStep[],
};

export interface WhyUsItem {
  index: string;
  title: string;
  body: string;
}

export const WHY_US_CONTENT = {
  eyebrow: 'REF. AC-05 · WORKING STANDARD',
  heading: 'Quiet clarity',
  headingEmphasis: 'before commitment',
  statement:
    'Buying land or a residence in Abuja works best when documentation, site access, and direct accountability are settled upfront.',
  items: [
    {
      index: '01',
      title: 'Guided physical or live-video estate inspections before commitment',
      body: 'Walk the access roads and building footprints yourself, or connect with our site team over live video from abroad.',
    },
    {
      index: '02',
      title: 'Clear documentation checkpoints explained upfront in plain language',
      body: 'Every title checkpoint and survey coordinate is laid out for review before reservation funds are discussed.',
    },
    {
      index: '03',
      title: 'Direct access to the Arievegold Concept desk on WhatsApp without middleman friction',
      body: 'Speak straight to the project desk that manages the estate, avoiding conflicting third-party quotes.',
    },
    {
      index: '04',
      title: 'Projects tailored for comfortable family living and long-term value in Abuja',
      body: 'Practical room proportions, compound parking, and estate infrastructure planned for daily residential use.',
    },
  ] as WhyUsItem[],
};

export interface TestimonialItem {
  id: string;
  tag: string;
  quote: string;
  attribution: string;
}

export const TESTIMONIALS_CONTENT = {
  eyebrow: 'REF. AC-06 · BUYER NOTES',
  heading: 'Words from inspected',
  headingEmphasis: 'clients',
  items: [
    {
      id: 't1',
      tag: 'PLACEHOLDER · REPLACE BEFORE LAUNCH',
      quote:
        '[CLIENT QUOTE PLACEHOLDER: e.g. Smooth inspection process and clear property brief from the Arievegold Concept team in Abuja.]',
      attribution: '[CLIENT NAME PLACEHOLDER, District]',
    },
    {
      id: 't2',
      tag: 'PLACEHOLDER · REPLACE BEFORE LAUNCH',
      quote: '[REPLACE WITH VERIFIED BUYER OR TENANT QUOTE]',
      attribution: '[CLIENT NAME PLACEHOLDER]',
    },
    {
      id: 't3',
      tag: 'PLACEHOLDER · REPLACE BEFORE LAUNCH',
      quote: '[REPLACE WITH VERIFIED LANDLORD OR INVESTOR QUOTE]',
      attribution: '[CLIENT NAME PLACEHOLDER]',
    },
  ] as TestimonialItem[],
};

export const CONTACT_CONTENT = {
  eyebrow: 'REF. AC-07 · SITE OFFICE',
  heading: 'Visit the desk in',
  headingEmphasis: 'Abuja',
  address: 'FCT, Abuja, Nigeria · [INSERT FULL STREET ADDRESS]',
  phoneDisplay: DISPLAY_PHONE,
  phoneHref: TEL_HREF,
  email: '[INSERT OFFICIAL EMAIL OR OMIT BEFORE LAUNCH]',
  hours: '[Mon–Fri 8:30am–5:30pm, Sat 10:00am–3:00pm · VERIFY HOURS]',
  /** Replace with verified Google Maps iframe embed URL; keep bracketed string until supplied */
  mapEmbedUrl: '[INSERT GOOGLE MAPS EMBED URL FOR FCT, ABUJA]',
};

export const FOOTER_CONTENT = {
  brand: 'Arievegold Concept',
  tagline: 'Residential estate development and serviced land across FCT, Abuja, Nigeria.',
  copyright: '© 2026 Arievegold Concept. All Rights Reserved.',
  social: [
    { label: 'WhatsApp', href: WHATSAPP_DEFAULT_HREF, isPlaceholder: false },
    { label: '[Instagram]', href: '#contact', isPlaceholder: true },
    { label: '[Facebook]', href: '#contact', isPlaceholder: true },
  ],
};
