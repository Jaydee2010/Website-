import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_DEFAULT_HREF } from '../data/site';

interface WhatsAppFabProps {
  hidden?: boolean;
}

export const WhatsAppFab: React.FC<WhatsAppFabProps> = ({ hidden = false }) => {
  return (
    <div
      className={`fixed z-40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hidden
          ? 'opacity-0 translate-y-4 pointer-events-none'
          : 'opacity-100 translate-y-0'
      }`}
      style={{
        bottom: 'calc(20px + env(safe-area-inset-bottom, 0px))',
        right: 'calc(20px + env(safe-area-inset-right, 0px))',
      }}
    >
      <div className="relative animate-wa-float">
        {/* Soft 6s pulse ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-wa-pulse pointer-events-none"
        />

        <a
          href={WHATSAPP_DEFAULT_HREF}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Arievegold Concept on WhatsApp"
          className="relative inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-[#14110F] font-medium text-sm px-4 py-3 min-h-[48px] min-w-[48px] rounded-full shadow-md transition-transform duration-200 active:scale-[0.97]"
        >
          <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
