import React, { Suspense, lazy, useState } from 'react';
import { ArrowDown, ArrowRight, Zap } from 'lucide-react';
import { IdentityProfile } from '../../data/portfolioContent';
import { ReactorFallbackSvg } from '../three/ReactorFallbackSvg';
import { MagneticButton } from '../ui/MagneticButton';
import { PWAInstallButton } from '../ui/PWAInstallButton';

const HeroReactorCanvas = lazy(() =>
  import('../three/HeroReactorCanvas').then((m) => ({ default: m.HeroReactorCanvas })),
);

interface HeroSectionProps {
  identity: IdentityProfile;
  reducedMotion: boolean;
  onNavigateAbout: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  identity,
  reducedMotion,
  onNavigateAbout,
}) => {
  const [pulseFeedback, setPulseFeedback] = useState(false);

  const handleCorePulse = () => {
    setPulseFeedback(true);
    window.setTimeout(() => setPulseFeedback(false), 600);
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-end md:items-center overflow-hidden bg-[#030306] pt-16"
    >
      {/* 3D Canvas Layer */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<ReactorFallbackSvg />}>
          <HeroReactorCanvas
            reducedMotion={reducedMotion}
            onCorePulse={handleCorePulse}
          />
        </Suspense>
      </div>

      {/* Measured contrast scrim so typography remains effortlessly legible over 3D glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-[#030306]/90 via-[#030306]/52 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 z-[1] pointer-events-none bg-gradient-to-t from-[#030306] via-[#030306]/70 to-transparent"
      />

      {/* Semantic Hero Typography Overlay — Immediately Visible */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 pb-20 pt-12 md:py-24 pointer-events-none">
        <div className="max-w-xl pointer-events-auto">
          <p className="text-sm font-medium text-[#00d4ff] tracking-wide mb-3">
            {identity.roleTitle}
          </p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.02]">
            {identity.brandName}
          </h1>

          <p className="mt-3 font-display text-xl sm:text-2xl font-semibold tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] via-[#818cf8] to-[#a855f7]">
            {identity.tagline}
          </p>

          <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg">
            {identity.heroSummary}
          </p>

          {/* Primary Action + Offline PWA Install */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              type="button"
              reducedMotion={reducedMotion}
              onClick={onNavigateAbout}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#030306] bg-[#00d4ff] hover:bg-[#5ce1ff] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Enter Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <PWAInstallButton variant="hero" />
          </div>

          {/* Subtle 3D interaction hint */}
          <div className="mt-8 flex items-center gap-2 text-xs text-slate-400">
            <Zap
              className={`w-3.5 h-3.5 transition-colors duration-200 ${
                pulseFeedback ? 'text-[#00d4ff]' : 'text-[#a855f7]'
              }`}
            />
            <span>
              Drag the 3D scene to inspect · Tap the reactor core to trigger an energy pulse
            </span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          onNavigateAbout();
        }}
        aria-label="Scroll to About Me section"
        className="hidden md:inline-flex items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-xs font-medium text-slate-400 hover:text-[#00d4ff] transition-colors"
      >
        <span>Scroll</span>
        <ArrowDown className="w-3.5 h-3.5" />
      </a>
    </section>
  );
};
