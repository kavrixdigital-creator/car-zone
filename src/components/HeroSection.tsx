import React, { useState } from 'react';
import { ArrowRight, MapPin, Phone, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, GENERATED_IMAGES } from '../data/carZoneData';
import { BrandLogo } from './BrandLogo';

export const HeroSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#09090B] border-b border-white/10"
    >
      {/* Full-bleed Studio Backdrop with Measured Contrast Scrim */}
      <div className="relative min-h-[600px] lg:min-h-[680px] flex items-center">
        <div className="absolute inset-0 z-0">
          {!imgError ? (
            <img
              src={GENERATED_IMAGES.heroBay}
              alt="Concept automotive detailing studio bay for CAR ZONE SERVICE STATION"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#09090B] via-[#18181C] to-[#09090B] studio-grid-bg flex items-center justify-center">
              <Sparkles className="w-12 h-12 text-[#FACC15]/40" />
            </div>
          )}
          {/* Measured dark scrim ensuring > 4.5:1 contrast across typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/85 to-[#09090B]/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/50"
          />
        </div>

        {/* Hero Foreground Container */}
        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-6">
              {/* Unboxed Location & Concept Kicker */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#CBD5E1]">
                <span className="text-[#FACC15] font-semibold tracking-wide">
                  North Karachi
                </span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>{BUSINESS_INFO.address}</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="text-[#94A3B8]">Website &amp; Studio Concept</span>
              </div>

              <h1 className="font-display font-bold text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[0.98] tracking-tight text-white [text-wrap:balance]">
                CAR ZONE SERVICE STATION.{' '}
                <span className="text-[#FACC15]">PRECISION WASH</span> &amp;{' '}
                <span className="text-[#CBD5E1]">VEHICLE DETAILING.</span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#CBD5E1]">
                Dedicated foam washing, cabin restoration, and paint correction services tailored
                for daily drivers and enthusiasts across Sector 11-B and North Karachi. Preview
                services, inspect cleaning results, and build an instant WhatsApp-style booking
                enquiry below.
              </p>

              {/* Single Dominant Primary CTA + Quiet Secondary Link */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#09090B] bg-[#FACC15] hover:bg-[#FDE047] rounded-md transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                >
                  <span>Build Booking Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-medium text-white bg-white/5 hover:bg-white/10 metallic-hairline rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore Services
                </a>
              </div>
            </div>

            {/* Right-aligned Concept Emblem & Visual Notice */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="w-full max-w-sm bg-[#121215]/90 backdrop-blur-md metallic-hairline rounded-lg p-5 space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3.5">
                  <BrandLogo />
                </div>
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-start gap-2.5 text-[#CBD5E1]">
                    <MapPin className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
                    <span>{BUSINESS_INFO.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[#CBD5E1] tabular-nums">
                    <Phone className="w-4 h-4 text-[#FACC15] shrink-0" />
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="hover:text-white transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed pt-1 border-t border-white/10">
                  Visual Disclaimer: Studio photography shown is an AI-generated concept render
                  prepared for client website presentation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Anchor Bar Below Hero Split */}
      <div className="bg-[#121215] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="text-xs font-medium text-[#94A3B8]">Station Location</p>
            <p className="mt-1 font-medium text-white">Plot A-581, Sector 11-B, North Karachi</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#94A3B8]">Core Focus</p>
            <p className="mt-1 font-medium text-white">Car Wash &amp; Vehicle Detailing</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#94A3B8]">Direct Contact</p>
            <p className="mt-1 font-mono font-medium text-[#FACC15] tabular-nums">
              {BUSINESS_INFO.phoneDisplay}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#94A3B8]">Presentation Mode</p>
            <p className="mt-1 font-medium text-[#CBD5E1]">
              Interactive Concept · No Live Bookings Sent
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
