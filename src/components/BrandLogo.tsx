import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Custom Geometric Automotive Crest SVG */}
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M6 10L20 4L34 10V22C34 29.5 27.6 34.8 20 37C12.4 34.8 6 29.5 6 22V10Z"
          fill="#121215"
          stroke="#CBD5E1"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M11 15.5L20 11L29 15.5L20 20L11 15.5Z"
          fill="#FACC15"
        />
        <path
          d="M11 21.5L20 26L29 21.5"
          stroke="#FAFAFA"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <path
          d="M14 27.5L20 30.5L26 27.5"
          stroke="#CBD5E1"
          strokeWidth="1.6"
          strokeLinecap="square"
        />
      </svg>
      <span className="font-display text-xl font-bold tracking-wider text-white uppercase whitespace-nowrap">
        CAR <span className="text-[#FACC15]">ZONE</span>
      </span>
    </span>
  );
};
