import React from 'react';

interface MarqueeDividerProps {
  brandName: string;
  tagline: string;
}

export const MarqueeDivider: React.FC<MarqueeDividerProps> = ({ brandName, tagline }) => {
  const phrase = `${brandName}  ·  ${tagline}  ·  Electrical & Electronics Engineering  ·  `;

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#05070e] py-3.5 select-none"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap text-xs font-mono tracking-[0.2em] text-slate-400">
        <span>{phrase.repeat(6)}</span>
        <span>{phrase.repeat(6)}</span>
      </div>
    </div>
  );
};
