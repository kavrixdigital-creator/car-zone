import React, { useState } from 'react';
import { Check, Plus, Sparkles } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/carZoneData';
import { TiltCard } from './TiltCard';

interface ServicesSectionProps {
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
}

type CategoryFilter = 'All' | ServiceItem['category'];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedServiceIds,
  onToggleService,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleServices =
    filter === 'All' ? SERVICES : SERVICES.filter((s) => s.category === filter);

  return (
    <section id="services" className="py-20 lg:py-24 bg-[#09090B] studio-grid-bg border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter Segmented Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#FACC15]">
              Service Capabilities
            </p>
            <h2 className="font-display font-bold text-[clamp(2rem,3.5vw,3rem)] leading-tight text-white [text-wrap:balance]">
              Tailored Care for Every Vehicle Surface
            </h2>
            <p className="text-[#CBD5E1] text-base leading-relaxed">
              Select one or multiple services to include directly in your booking enquiry preview.
              Service quotes and bay duration are confirmed directly by phone or on-site inspection.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#121215] metallic-hairline rounded-lg self-start lg:self-auto"
          >
            {(['All', 'Car Wash', 'Detailing', 'Protection'] as CategoryFilter[]).map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FACC15] text-[#09090B] font-semibold'
                      : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Service Grid with 3D Tilt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service) => {
            const isSelected = selectedServiceIds.includes(service.id);
            const hasImage = Boolean(service.image) && !failedImages[service.id];

            return (
              <TiltCard
                key={service.id}
                className={`flex flex-col justify-between bg-[#121215] rounded-lg transition-colors duration-150 ${
                  isSelected
                    ? 'border border-[#FACC15]/80'
                    : 'metallic-hairline hover:border-white/25'
                }`}
              >
                <div>
                  {/* Optional Visual Header for Primary Services */}
                  {service.image && (
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#18181C] border-b border-white/10">
                      {hasImage ? (
                        <img
                          src={service.image}
                          alt={`${service.title} concept studio visual`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#121215] to-[#1E1E24] p-6 text-center">
                          <Sparkles className="w-8 h-8 text-[#FACC15]/60" />
                          <span className="text-xs text-[#94A3B8]">{service.title}</span>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#121215] via-transparent to-transparent"
                      />
                      <span className="absolute bottom-2.5 left-4 text-[11px] font-medium text-[#CBD5E1]">
                        Concept Studio Render
                      </span>
                    </div>
                  )}

                  <div className="p-6 space-y-4">
                    {/* Unboxed Metadata Line (Zero-Pill Rule) */}
                    <div className="flex items-center justify-between gap-3 text-xs text-[#94A3B8]">
                      <span className="font-mono font-semibold text-[#FACC15] tabular-nums">
                        {service.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#CBD5E1] font-medium">{service.category}</span>
                      <span className="ml-auto text-[#94A3B8]">Inspection-Quoted</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white leading-snug">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[#CBD5E1] leading-relaxed">{service.summary}</p>

                    <ul className="space-y-2 pt-2 border-t border-white/10">
                      {service.scope.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#CBD5E1]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#FACC15] shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer: Suitability + Interactive Add-to-Enquiry Button */}
                <div className="px-6 pb-6 pt-3 mt-auto space-y-4">
                  <p className="text-xs text-[#94A3B8]">
                    Suitable for: <span className="text-[#CBD5E1]">{service.recommendedFor}</span>
                  </p>

                  <button
                    type="button"
                    onClick={() => onToggleService(service.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#FACC15] text-[#09090B] hover:bg-[#FDE047]'
                        : 'bg-white/5 text-white hover:bg-white/10 metallic-hairline'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Selected for Enquiry</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 text-[#FACC15]" />
                        <span>Add to Enquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Selected Services Sync Bar */}
        {selectedServiceIds.length > 0 && (
          <div className="mt-8 p-4 sm:px-6 bg-[#121215] metallic-hairline-strong rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-[#CBD5E1]">
              <span className="font-mono font-semibold text-[#FACC15] tabular-nums">
                {selectedServiceIds.length}
              </span>{' '}
              {selectedServiceIds.length === 1 ? 'service' : 'services'} queued in your booking
              enquiry preview.
            </div>
            <a
              href="#booking"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#09090B] bg-[#FACC15] hover:bg-[#FDE047] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Continue to Booking Enquiry
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
