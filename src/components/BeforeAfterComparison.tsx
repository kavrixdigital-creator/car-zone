import React, { useRef, useState } from 'react';
import { MoveHorizontal, Sparkles } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/carZoneData';

export const BeforeAfterComparison: React.FC = () => {
  const [sliderPct, setSliderPct] = useState<number>(52);
  const [isDragging, setIsDragging] = useState(false);
  const [beforeErr, setBeforeErr] = useState(false);
  const [afterErr, setAfterErr] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setSliderPct(Math.round(clamped * 10) / 10);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setIsDragging(false);
    }
  };

  return (
    <section id="comparison" className="py-20 lg:py-24 bg-[#121215] border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#FACC15]">
              Interactive Comparison Concept
            </p>
            <h2 className="font-display font-bold text-[clamp(2rem,3.5vw,3rem)] leading-tight text-white [text-wrap:balance]">
              Before &amp; After Detailing Transformation
            </h2>
            <p className="text-[#CBD5E1] text-base leading-relaxed">
              Drag the divider handle across the frame to compare incoming road-dust buildup with a
              fully decontaminated, gloss-finished exterior.
            </p>
          </div>

          {/* Preset Quick-Jump Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#94A3B8] mr-1">Inspect View:</span>
            {[
              { label: 'Focus After (15%)', value: 15 },
              { label: '50 / 50 Split', value: 50 },
              { label: 'Focus Before (85%)', value: 85 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setSliderPct(preset.value)}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  Math.abs(sliderPct - preset.value) < 3
                    ? 'bg-[#FACC15] text-[#09090B] font-semibold'
                    : 'bg-[#09090B] text-[#CBD5E1] hover:text-white metallic-hairline'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Split Comparison Viewport */}
        <div className="bg-[#09090B] metallic-hairline-strong rounded-xl overflow-hidden">
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[16/9] w-full select-none touch-none cursor-ew-resize overflow-hidden"
            role="group"
            aria-label="Interactive before and after car cleaning comparison"
          >
            {/* Base Layer: AFTER (Detailed) */}
            <div className="absolute inset-0">
              {!afterErr ? (
                <img
                  src={GENERATED_IMAGES.afterDetailed}
                  alt="Concept studio render after complete detailing and ceramic gloss finish"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={() => setAfterErr(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#09090B] to-[#18181C] flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-[#FACC15]/50" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none"
              />
            </div>

            {/* Overlay Layer: BEFORE (Unwashed), clipped via GPU clip-path */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: `inset(0 ${100 - sliderPct}% 0 0)`,
              }}
            >
              {!beforeErr ? (
                <img
                  src={GENERATED_IMAGES.beforeDirty}
                  alt="Concept studio render before washing showing dust and road film"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={() => setBeforeErr(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#1C1C21] to-[#121215] flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-[#94A3B8]/50" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none"
              />
            </div>

            {/* Corner Unboxed Labels */}
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
              <span className="px-3 py-1.5 text-xs font-semibold tracking-wide bg-[#09090B]/85 text-[#CBD5E1] metallic-hairline rounded">
                Before · Heavy Dust &amp; Road Film
              </span>
            </div>
            <div className="absolute top-4 right-4 z-10 pointer-events-none">
              <span className="px-3 py-1.5 text-xs font-semibold tracking-wide bg-[#FACC15] text-[#09090B] rounded">
                After · Detailed Gloss Finish
              </span>
            </div>

            {/* Vertical Divider & Center Handle */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 z-20 w-0.5 bg-[#FACC15] pointer-events-none"
              style={{ left: `${sliderPct}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FACC15] text-[#09090B] shadow-lg flex items-center justify-center border-2 border-[#09090B]">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Accessible Keyboard Range Bar & Concept Disclaimer Footer */}
          <div className="p-4 sm:px-6 bg-[#09090B] border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1 max-w-md">
              <label
                htmlFor="before-after-range"
                className="text-xs font-medium text-[#CBD5E1] whitespace-nowrap"
              >
                Split Position
              </label>
              <input
                id="before-after-range"
                type="range"
                min={4}
                max={96}
                step={0.5}
                value={sliderPct}
                onChange={(e) => setSliderPct(Number(e.target.value))}
                className="w-full accent-[#FACC15] cursor-pointer"
                aria-label="Adjust before and after comparison split percentage"
              />
              <span className="font-mono text-xs text-[#FACC15] tabular-nums w-11 text-right">
                {Math.round(sliderPct)}%
              </span>
            </div>

            <p className="text-xs text-[#94A3B8]">
              Concept Demonstration: AI-generated automotive renders illustrating wash &amp; gloss
              contrast—not actual customer vehicle photos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
