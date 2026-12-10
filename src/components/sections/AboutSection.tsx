import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Maximize2, UserCheck } from 'lucide-react';
import { IdentityProfile } from '../../data/portfolioContent';
import { PhotoLightbox } from '../ui/PhotoLightbox';

interface AboutSectionProps {
  identity: IdentityProfile;
  reducedMotion: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ identity, reducedMotion }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section id="about" className="relative py-24 md:py-32 border-t border-white/10 bg-[#030306]">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-[#00d4ff] tracking-wider mb-2">01. About Me</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white max-w-2xl">
            {identity.aboutHeadline}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Read-Only Photograph Frame (Click to open Lightbox) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[400px] rounded-2xl bg-[#090b13] border border-white/12 overflow-hidden flex flex-col justify-between">
              {identity.photoUrl ? (
                <div className="relative flex-1 flex flex-col justify-between bg-[#05070e]">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open Diwaker's photograph in full size"
                    className="group relative flex-1 flex items-center justify-center p-3 overflow-hidden cursor-zoom-in focus-visible:outline-none"
                  >
                    <img
                      src={identity.photoUrl}
                      alt="Photograph of Diwaker"
                      referrerPolicy="no-referrer"
                      className="max-h-[440px] w-auto max-w-full object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <span className="absolute top-5 right-5 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-black/75 border border-white/15 group-hover:border-[#00d4ff] rounded-lg transition-colors">
                      <Maximize2 className="w-3.5 h-3.5 text-[#00d4ff]" />
                      <span>View Full Size</span>
                    </span>
                  </button>

                  <div className="px-6 py-4 border-t border-white/10 bg-[#090b13] flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-white">{identity.brandName}</p>
                      <p className="text-xs text-slate-400">Tap photo to zoom & inspect</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="px-3.5 py-2 text-xs font-medium text-[#00d4ff] bg-[#101526] border border-white/15 hover:border-[#00d4ff] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Full View
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col justify-between p-6">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>Portrait Frame · Placeholder</span>
                    <span className="text-[#a855f7]">Awaiting Photo</span>
                  </div>

                  <div className="my-auto py-8 flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-full bg-[#111629] border border-[#00d4ff]/35 flex items-center justify-center mb-5">
                      <UserCheck className="w-10 h-10 text-[#00d4ff]" />
                    </div>
                    <p className="font-display text-lg font-semibold text-white">
                      {identity.photoPlaceholderLabel}
                    </p>
                    <p className="mt-2 text-sm text-slate-400 max-w-xs leading-relaxed">
                      Reserved for Diwaker’s real photograph. Once added, clicking the portrait opens the full-screen zoom viewer.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                    <span>Offline & APK Ready</span>
                    <span className="font-mono text-[#00d4ff]">Full-Screen Zoom Wired</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Natural Student Introduction & Specs */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="p-7 rounded-2xl bg-[#090b13] border border-white/10">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="font-display text-lg font-semibold text-white">About Diwaker</h3>
              </div>
              <p className="text-base text-slate-300 leading-relaxed">{identity.aboutStory}</p>
            </div>

            <div className="rounded-2xl bg-[#090b13] border border-white/10 divide-y divide-white/10">
              {identity.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="text-xs font-mono text-slate-400">{spec.label}</span>
                  <span
                    className={`text-sm font-medium ${
                      spec.isPlaceholder ? 'text-slate-400 italic' : 'text-white'
                    }`}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {identity.photoUrl && (
        <PhotoLightbox
          open={lightboxOpen}
          src={identity.photoUrl}
          alt="Full-resolution photograph of Diwaker"
          caption={`${identity.brandName} — ${identity.roleTitle}`}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </section>
  );
};
