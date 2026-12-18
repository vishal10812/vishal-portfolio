import React from 'react';
import { WhatsApp } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

export default function WhatsAppFloatingButton() {
  return (
    <aside aria-label="Quick WhatsApp Contact" className="group">
      <a
        href={portfolioData.personal.socials.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Send message on WhatsApp"
        className="flex items-center gap-2 rounded-full bg-[#25D366] px-3 py-2.5 text-white shadow-md shadow-[#25D366]/25 transition-all duration-300 hover:scale-105 hover:bg-[#20bd5a] active:scale-95"
      >
        <div className="relative">
          <WhatsApp className="h-4 w-4 text-white" />
          <span className="absolute -top-1 -right-1 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
        </div>
        <span className="text-[11px] font-semibold tracking-wide">
          WhatsApp
        </span>
      </a>
    </aside>
  );
}
