import React from 'react';

interface SchematicPreviewProps {
  type: 'waveform' | 'circuit' | 'power';
}

export const SchematicPreview: React.FC<SchematicPreviewProps> = ({ type }) => {
  return (
    <div className="relative w-full h-44 bg-[#070911] border-b border-white/10 overflow-hidden flex items-center justify-center">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 70% 30%, rgba(0, 212, 255, 0.16), transparent 60%), radial-gradient(circle at 25% 75%, rgba(147, 51, 234, 0.16), transparent 60%)',
        }}
      />

      {type === 'power' && (
        <svg viewBox="0 0 360 150" className="w-full h-full p-5" fill="none">
          <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
            <line x1="20" y1="35" x2="340" y2="35" />
            <line x1="20" y1="75" x2="340" y2="75" />
            <line x1="20" y1="115" x2="340" y2="115" />
          </g>
          {/* Transformer coil schematic */}
          <path
            d="M36 75 H98 C98 58 118 58 118 75 C118 58 138 58 138 75 C138 58 158 58 158 75 H166"
            stroke="#00d4ff"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line x1="176" y1="44" x2="176" y2="106" stroke="#a855f7" strokeWidth="2" />
          <line x1="184" y1="44" x2="184" y2="106" stroke="#a855f7" strokeWidth="2" />
          <path
            d="M194 75 H202 C202 92 222 92 222 75 C222 92 242 92 242 75 C242 92 262 92 262 75 H324"
            stroke="#00d4ff"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="36" cy="75" r="4" fill="#00d4ff" />
          <circle cx="324" cy="75" r="4" fill="#a855f7" />
        </svg>
      )}

      {type === 'circuit' && (
        <svg viewBox="0 0 360 150" className="w-full h-full p-5" fill="none">
          <rect
            x="130"
            y="42"
            width="100"
            height="66"
            rx="4"
            stroke="#00d4ff"
            strokeWidth="1.75"
            fill="rgba(0,212,255,0.05)"
          />
          <path
            d="M32 58 H130 M32 92 H130 M230 58 H328 M230 92 H328"
            stroke="#2563eb"
            strokeWidth="1.75"
          />
          <path
            d="M180 42 V22 H286 V58 M180 108 V128 H74 V92"
            stroke="#a855f7"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="180" cy="75" r="11" stroke="#00d4ff" strokeWidth="1.75" />
          <circle cx="180" cy="75" r="3.5" fill="#a855f7" />
        </svg>
      )}

      {type === 'waveform' && (
        <svg viewBox="0 0 360 150" className="w-full h-full p-5" fill="none">
          <line x1="24" y1="75" x2="336" y2="75" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <path
            d="M24 75 Q 54 22, 84 75 T 144 75 T 204 75 T 264 75 T 324 75"
            stroke="#00d4ff"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M24 75 Q 54 114, 84 75 T 144 75 T 204 75 T 264 75 T 324 75"
            stroke="#a855f7"
            strokeOpacity="0.8"
            strokeWidth="1.75"
            strokeDasharray="5 5"
          />
        </svg>
      )}
    </div>
  );
};
