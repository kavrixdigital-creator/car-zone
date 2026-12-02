import React, { useState } from 'react';
import { ExternalLink, MapPin, MessageSquare, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/carZoneData';

export const FloatingContactButton: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div
          role="dialog"
          aria-label="Quick Contact Actions"
          className="w-72 bg-[#121215] metallic-hairline-strong rounded-xl p-4 shadow-2xl space-y-3"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div>
              <p className="font-display text-base font-bold text-white tracking-wide">
                CAR ZONE CONTACT
              </p>
              <p className="text-[11px] text-[#94A3B8]">North Karachi · Sector 11-B</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-7 h-7 rounded flex items-center justify-center text-[#94A3B8] hover:text-white hover:bg-white/10 cursor-pointer"
              aria-label="Close contact options"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2 text-xs">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex items-center justify-between px-3 py-2.5 rounded-md bg-[#FACC15] text-[#09090B] font-semibold hover:bg-[#FDE047] transition-colors"
            >
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </span>
            </a>

            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-3 py-2.5 rounded-md bg-[#09090B] text-white hover:bg-white/5 metallic-hairline transition-colors"
            >
              <span className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Enquiry Preview</span>
              </span>
            </a>

            <a
              href={BUSINESS_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3 py-2.5 rounded-md bg-[#09090B] text-[#CBD5E1] hover:text-white hover:bg-white/5 metallic-hairline transition-colors"
            >
              <span>TikTok {BUSINESS_INFO.tiktokHandle}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#FACC15]" />
            </a>

            <a
              href="#location"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-[#94A3B8] hover:text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#FACC15] shrink-0" />
              <span className="truncate">{BUSINESS_INFO.address}</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close quick contact menu' : 'Open quick contact menu'}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#FACC15] hover:bg-[#FDE047] text-[#09090B] font-semibold text-sm shadow-lg transition-transform duration-150 hover:scale-[1.03] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {open ? (
          <>
            <X className="w-4 h-4" />
            <span>Close</span>
          </>
        ) : (
          <>
            <Phone className="w-4 h-4" />
            <span>Contact Station</span>
          </>
        )}
      </button>
    </div>
  );
};
