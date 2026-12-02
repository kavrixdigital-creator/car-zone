import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Comparison', href: '#comparison' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Booking', href: '#booking' },
  { label: 'Dashboard', href: '#dashboard' },
] as const;

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#09090B]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15] rounded"
          aria-label="CAR ZONE SERVICE STATION Home"
        >
          <BrandLogo compact />
        </a>

        {/* Zone 2: Clean Single-line Text Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#CBD5E1]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-white transition-colors duration-150 border-b border-transparent hover:border-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#09090B] bg-[#FACC15] hover:bg-[#FDE047] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
          >
            Book Enquiry
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#CBD5E1] hover:text-white hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#FACC15]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="md:hidden bg-[#121215] border-b border-white/10 px-4 py-4 space-y-1">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 text-base font-medium text-[#CBD5E1] hover:text-white hover:bg-white/5 rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#location"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-3 text-base font-medium text-[#CBD5E1] hover:text-white hover:bg-white/5 rounded-md transition-colors"
            >
              Location &amp; Contact
            </a>
          </nav>
          <div className="pt-2">
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full px-5 py-3 text-sm font-semibold text-[#09090B] bg-[#FACC15] hover:bg-[#FDE047] rounded-md transition-colors"
            >
              Book Enquiry
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
