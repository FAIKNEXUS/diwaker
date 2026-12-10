import React from 'react';
import { NavItem } from './TopNav';
import { PWAInstallButton } from '../ui/PWAInstallButton';

interface FooterProps {
  brandName: string;
  tagline: string;
  navItems: NavItem[];
}

const FaikNexusMark: React.FC = () => (
  <svg
    viewBox="0 0 64 64"
    className="w-5 h-5 shrink-0"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="fn-silver" x1="8" y1="12" x2="48" y2="20" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f1f5f9" />
        <stop offset="100%" stopColor="#94a3b8" />
      </linearGradient>
      <linearGradient id="fn-blue-purple" x1="18" y1="18" x2="50" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00d4ff" />
        <stop offset="50%" stopColor="#2563eb" />
        <stop offset="100%" stopColor="#a855f7" />
      </linearGradient>
      <linearGradient id="fn-orbit" x1="6" y1="44" x2="58" y2="16" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00d4ff" />
        <stop offset="55%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#a855f7" />
      </linearGradient>
    </defs>

    {/* Subtle outer circular ring */}
    <circle
      cx="32"
      cy="32"
      r="25"
      stroke="url(#fn-orbit)"
      strokeOpacity="0.45"
      strokeWidth="1.4"
    />

    {/* Geometric F frame */}
    <path
      d="M14 44 L23.5 16 H48 L43.5 22.5 H28.5 L21 44 Z"
      fill="url(#fn-silver)"
    />
    {/* F middle bar */}
    <path d="M31.5 26 H44.5 L41 32 H34.5 Z" fill="#00d4ff" />

    {/* Interlocking N diagonal & right leg */}
    <path
      d="M23 41 L29.5 23 L45 45 H38 L29.8 33 L26.5 41 Z"
      fill="url(#fn-blue-purple)"
    />

    {/* Sweeping orbital energy arc */}
    <path
      d="M9 39 C15 47, 45 36, 55 18"
      stroke="url(#fn-orbit)"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="53.5" cy="19.5" r="2.2" fill="#00d4ff" />
  </svg>
);

export const Footer: React.FC<FooterProps> = ({ brandName, tagline, navItems }) => {
  return (
    <footer className="border-t border-white/10 bg-[#030306] pt-10 pb-8">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="font-display text-sm font-bold tracking-[0.18em] text-white">
              {brandName} — {tagline}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Electrical & Electronics Engineering Diploma Portfolio
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-xs font-medium text-slate-400 hover:text-[#00d4ff] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <PWAInstallButton variant="footer" />
          </div>
        </div>

        {/* Subtle Developer Signature */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-slate-500">
            © {new Date().getFullYear()} {brandName}. All rights reserved.
          </p>

          <div className="inline-flex items-center gap-2.5">
            <FaikNexusMark />
            <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-slate-400 uppercase">
              Made by{' '}
              <span className="text-slate-200">FAIK</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] via-[#60a5fa] to-[#a855f7]">
                NEXUS
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
