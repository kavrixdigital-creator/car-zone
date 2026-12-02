import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/carZoneData';
import { BrandLogo } from './BrandLogo';

export const LocationContactFooter: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'phone' | 'address' | null>(null);

  const copyText = async (text: string, field: 'phone' | 'address') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <>
      <section id="location" className="py-20 lg:py-24 bg-[#121215] border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left: Contact Information & Direct Channels */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wider text-[#FACC15]">
                  North Karachi Location &amp; Contact
                </p>
                <h2 className="font-display font-bold text-[clamp(2rem,3.5vw,3rem)] leading-tight text-white [text-wrap:balance]">
                  Visit {BUSINESS_INFO.name}
                </h2>
                <p className="text-[#CBD5E1] text-base leading-relaxed">
                  Serving Sector 11-B and surrounding blocks of North Karachi. Call directly to
                  confirm service availability, operating hours, and vehicle bay slots.
                </p>
              </div>

              <div className="space-y-4">
                {/* Address Block */}
                <div className="p-5 bg-[#09090B] metallic-hairline rounded-lg space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-[#94A3B8]">Address</p>
                        <p className="mt-0.5 text-base font-medium text-white">
                          {BUSINESS_INFO.address}
                        </p>
                        <p className="text-xs text-[#94A3B8]">{BUSINESS_INFO.city}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(BUSINESS_INFO.address, 'address')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:text-white bg-white/5 hover:bg-white/10 rounded cursor-pointer shrink-0"
                    >
                      {copiedField === 'address' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#FACC15]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Phone Block */}
                <div className="p-5 bg-[#09090B] metallic-hairline rounded-lg flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#FACC15] shrink-0" />
                    <div>
                      <p className="text-xs text-[#94A3B8]">Phone / Enquiries</p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="mt-0.5 block text-lg font-mono font-semibold text-white hover:text-[#FACC15] transition-colors tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(BUSINESS_INFO.phoneDisplay, 'phone')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:text-white bg-white/5 hover:bg-white/10 rounded cursor-pointer shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#FACC15]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* TikTok Profile Link */}
                <a
                  href={BUSINESS_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 bg-[#09090B] metallic-hairline hover:border-[#FACC15]/60 rounded-lg flex items-center justify-between gap-3 transition-colors group"
                >
                  <div>
                    <p className="text-xs text-[#94A3B8]">Official TikTok Channel</p>
                    <p className="mt-0.5 text-base font-semibold text-white group-hover:text-[#FACC15] transition-colors">
                      {BUSINESS_INFO.tiktokHandle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FACC15]">
                    <span>Visit TikTok</span>
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </a>
              </div>
            </div>

            {/* Right: Static Vector Location Schematic (Zero Paid APIs) */}
            <div className="lg:col-span-7 bg-[#09090B] metallic-hairline rounded-xl overflow-hidden flex flex-col justify-between">
              <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#CBD5E1]">
                  Sector 11-B, North Karachi · Static Location Schematic
                </span>
                <a
                  href={BUSINESS_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FACC15] hover:text-[#FDE047]"
                >
                  <span>Search Plot A-581 on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Clean Architectural SVG Sector Grid */}
              <div className="relative flex-1 min-h-[300px] p-6 flex items-center justify-center studio-grid-bg">
                <svg
                  viewBox="0 0 600 320"
                  className="w-full h-full max-h-[340px]"
                  role="img"
                  aria-label="Schematic locator for Plot A-581, Sector 11-B, North Karachi"
                >
                  {/* Grid & Arterials */}
                  <rect x="0" y="0" width="600" height="320" fill="#0D0D10" rx="8" />
                  <path
                    d="M40 70 H560 M40 160 H560 M40 250 H560 M130 20 V300 M300 20 V300 M470 20 V300"
                    stroke="#CBD5E1"
                    strokeOpacity="0.12"
                    strokeWidth="2"
                  />
                  {/* Highlighted Sector Block */}
                  <rect
                    x="145"
                    y="82"
                    width="310"
                    height="156"
                    fill="#18181D"
                    stroke="#CBD5E1"
                    strokeOpacity="0.22"
                    strokeWidth="1.5"
                    rx="4"
                  />
                  <text
                    x="162"
                    y="108"
                    fill="#94A3B8"
                    fontSize="12"
                    fontFamily="DM Sans, sans-serif"
                    fontWeight="600"
                  >
                    SECTOR 11-B · NORTH KARACHI
                  </text>

                  {/* Station Plot Marker */}
                  <rect
                    x="274"
                    y="136"
                    width="52"
                    height="36"
                    rx="4"
                    fill="#FACC15"
                    fillOpacity="0.18"
                    stroke="#FACC15"
                    strokeWidth="2"
                  />
                  <circle cx="300" cy="154" r="6" fill="#FACC15" />

                  <text
                    x="300"
                    y="196"
                    textAnchor="middle"
                    fill="#FAFAFA"
                    fontSize="14"
                    fontFamily="Barlow Condensed, sans-serif"
                    fontWeight="700"
                    letterSpacing="0.06em"
                  >
                    CAR ZONE SERVICE STATION
                  </text>
                  <text
                    x="300"
                    y="216"
                    textAnchor="middle"
                    fill="#FACC15"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    PLOT A-581 · SECTOR 11-B
                  </text>
                </svg>
              </div>

              <div className="px-5 py-3 border-t border-white/10 text-xs text-[#94A3B8]">
                Illustrative sector schematic for offline/static client presentation. Use the link
                above for external map navigation.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#09090B] py-10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <BrandLogo compact />
            <p className="text-xs text-[#94A3B8] max-w-xl leading-relaxed">
              {BUSINESS_INFO.name} · {BUSINESS_INFO.address} · Tel: {BUSINESS_INFO.phoneDisplay}.
              This static website concept uses AI-generated automotive visuals and sample enquiry
              data strictly for client presentation.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#CBD5E1]"
          >
            <a href="#services" className="hover:text-[#FACC15] transition-colors">
              Services
            </a>
            <a href="#comparison" className="hover:text-[#FACC15] transition-colors">
              Before &amp; After
            </a>
            <a href="#gallery" className="hover:text-[#FACC15] transition-colors">
              Gallery
            </a>
            <a href="#booking" className="hover:text-[#FACC15] transition-colors">
              Booking Preview
            </a>
            <a href="#dashboard" className="hover:text-[#FACC15] transition-colors">
              Sample Dashboard
            </a>
            <a
              href={BUSINESS_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FACC15] transition-colors"
            >
              TikTok
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
};
