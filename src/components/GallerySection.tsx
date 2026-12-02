import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Sparkles, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/carZoneData';
import { TiltCard } from './TiltCard';

type GalleryCategory = 'All' | GalleryItem['category'];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section id="gallery" className="py-20 lg:py-24 bg-[#09090B] border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#FACC15]">
              Concept Studio Gallery
            </p>
            <h2 className="font-display font-bold text-[clamp(2rem,3.5vw,3rem)] leading-tight text-white [text-wrap:balance]">
              Service Station Visual Showcase
            </h2>
            <p className="text-[#CBD5E1] text-base leading-relaxed">
              Concept photography showcasing bay lighting, snow-foam wash stages, interior trim
              care, and paint refinement. Click any frame to inspect in full detail.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#121215] metallic-hairline rounded-lg self-start lg:self-auto"
          >
            {(['All', 'Detailing Bay', 'Wash & Foam', 'Interior & Paint'] as GalleryCategory[]).map(
              (category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#FACC15] text-[#09090B] font-semibold'
                        : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {category}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Responsive Asymmetric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const isBroken = failedImages[item.id];
            return (
              <TiltCard
                key={item.id}
                maxTiltDeg={5}
                className="group bg-[#121215] metallic-hairline hover:border-white/25 rounded-lg overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="w-full text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FACC15]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#18181C]">
                    {!isBroken ? (
                      <img
                        src={item.image}
                        alt={`${item.title} - ${item.conceptNote}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#121215] to-[#1D1D22] p-6">
                        <Sparkles className="w-8 h-8 text-[#FACC15]/50" />
                        <span className="text-xs text-[#94A3B8]">{item.title}</span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-black/15 to-transparent"
                    />
                    <span className="absolute top-3 right-3 w-9 h-9 rounded-md bg-[#09090B]/80 metallic-hairline flex items-center justify-center text-[#CBD5E1] group-hover:text-[#FACC15] transition-colors">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                      <span className="text-[#FACC15] font-medium">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.conceptNote}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-[#FACC15] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">{item.caption}</p>
                  </div>
                </button>
              </TiltCard>
            );
          })}
        </div>
      </div>

      {/* Interactive Gallery Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#121215] metallic-hairline-strong rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="text-xs sm:text-sm text-[#CBD5E1] flex items-center gap-2">
                <span className="font-semibold text-white">{activeLightboxItem.title}</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="text-[#FACC15]">{activeLightboxItem.conceptNote}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="w-9 h-9 rounded-md flex items-center justify-center text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close gallery preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#09090B] aspect-[16/10] w-full flex items-center justify-center">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <p className="text-sm text-[#CBD5E1]">{activeLightboxItem.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-white/5 hover:bg-white/10 metallic-hairline rounded-md cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-white/5 hover:bg-white/10 metallic-hairline rounded-md cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
