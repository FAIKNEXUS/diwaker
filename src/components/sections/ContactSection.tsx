import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SocialChannel } from '../../data/portfolioContent';

interface ContactSectionProps {
  headline: string;
  prompt: string;
  socials: SocialChannel[];
  reducedMotion: boolean;
}

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
    <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.2" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
    <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="3.8" />
    <path d="M7.5 10.5v6M7.5 7.5v.01M11.5 16.5v-6M11.5 12.6a2.5 2.5 0 0 1 5 0v3.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ContactSection: React.FC<ContactSectionProps> = ({
  headline,
  prompt,
  socials,
  reducedMotion,
}) => {
  if (socials.length === 0) return null;

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-white/10 bg-[#030306]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono text-[#00d4ff] tracking-wider mb-2">07. Connect</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">{headline}</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">{prompt}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {socials.map((social, idx) => {
            const isInstagram = social.platform === 'Instagram';
            return (
              <motion.a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`group p-7 sm:p-8 rounded-2xl bg-[#090b13] border border-white/10 transition-all duration-200 flex items-center justify-between gap-6 ${
                  isInstagram
                    ? 'hover:border-[#a855f7]/60'
                    : 'hover:border-[#00d4ff]/60'
                }`}
              >
                <div className="flex items-center gap-5 min-w-0">
                  <div
                    className={`w-13 h-13 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                      isInstagram
                        ? 'bg-[#a855f7]/10 border-[#a855f7]/35 text-[#a855f7] group-hover:bg-[#a855f7]/20'
                        : 'bg-[#00d4ff]/10 border-[#00d4ff]/35 text-[#00d4ff] group-hover:bg-[#00d4ff]/20'
                    }`}
                  >
                    {isInstagram ? (
                      <InstagramIcon className="w-6 h-6" />
                    ) : (
                      <LinkedInIcon className="w-6 h-6" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-mono text-slate-400 mb-1">{social.platform}</p>
                    <h3 className="font-display text-xl font-semibold text-white truncate">
                      {social.handle}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400 truncate">{social.url}</p>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold shrink-0 transition-colors ${
                    isInstagram
                      ? 'bg-[#a855f7]/15 text-[#d8b4fe] group-hover:bg-[#a855f7] group-hover:text-white'
                      : 'bg-[#00d4ff]/15 text-[#7dd3fc] group-hover:bg-[#00d4ff] group-hover:text-[#030306]'
                  }`}
                >
                  <span>Visit</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
