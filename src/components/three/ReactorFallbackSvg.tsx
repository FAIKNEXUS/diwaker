import React from 'react';

interface ReactorFallbackSvgProps {
  pulseCount?: number;
}

export const ReactorFallbackSvg: React.FC<ReactorFallbackSvgProps> = ({ pulseCount = 0 }) => {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#030306]"
    >
      {/* Ambient radial lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 60% 48%, rgba(0, 212, 255, 0.16) 0%, rgba(147, 51, 234, 0.12) 32%, rgba(3, 3, 6, 0.98) 72%)',
        }}
      />

      <svg
        viewBox="0 0 1200 760"
        className="w-full h-full max-w-[1440px] opacity-90 select-none"
        fill="none"
      >
        <defs>
          <radialGradient id="corePlasma" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="28%" stopColor="#00d4ff" stopOpacity="0.88" />
            <stop offset="68%" stopColor="#9333ea" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#030306" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ringBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#2563eb" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Perspective floor rings */}
        <g opacity="0.25" stroke="#00d4ff" strokeWidth="1">
          <ellipse cx="700" cy="610" rx="460" ry="78" />
          <ellipse cx="700" cy="610" rx="340" ry="56" stroke="#a855f7" />
          <ellipse cx="700" cy="610" rx="220" ry="34" />
        </g>

        {/* Giant Reactor Core */}
        <g transform={`translate(710, 355) scale(${pulseCount > 0 ? 1.02 : 1})`}>
          <circle cx="0" cy="0" r="245" fill="url(#corePlasma)" />
          <ellipse
            cx="0"
            cy="0"
            rx="235"
            ry="88"
            transform="rotate(-22)"
            stroke="url(#ringBlue)"
            strokeWidth="2.5"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="215"
            ry="76"
            transform="rotate(34)"
            stroke="#00d4ff"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="178"
            ry="178"
            stroke="#a855f7"
            strokeOpacity="0.5"
            strokeDasharray="10 14"
            strokeWidth="1.5"
          />
          <circle cx="0" cy="0" r="78" fill="#050811" stroke="#00d4ff" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="56" fill="url(#corePlasma)" />
        </g>

        {/* Stylized Futuristic Silhouette */}
        <g transform="translate(340, 290)" opacity="0.92">
          {/* Hexagonal Dais */}
          <polygon
            points="-68,265 0,242 68,265 55,286 -55,286"
            fill="#0c111f"
            stroke="#00d4ff"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          {/* Stylized figure silhouette */}
          <path
            d="M-16,258 L-24,175 L-38,112 L-22,74 L22,74 L38,112 L24,175 L16,258 L6,258 L0,188 L-6,258 Z"
            fill="#0b0f1b"
            stroke="#38bdf8"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          {/* Pauldrons */}
          <path
            d="M-44,82 L-20,66 L20,66 L44,82 L32,102 L-32,102 Z"
            fill="#11182c"
            stroke="#a855f7"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          {/* Chest Core */}
          <circle cx="0" cy="108" r="8" fill="#00d4ff" />
          {/* Helm & Visor */}
          <path
            d="M-15,58 C-17,34 -12,20 0,20 C12,20 17,34 15,58 Z"
            fill="#11182c"
            stroke="#38bdf8"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          <path d="M-10,41 L12,41" stroke="#00d4ff" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};
