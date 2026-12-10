import React from 'react';
import { motion } from 'motion/react';
import { InterestItem } from '../../data/portfolioContent';

interface BeyondSectionProps {
  interests: InterestItem[];
  reducedMotion: boolean;
}

export const BeyondSection: React.FC<BeyondSectionProps> = ({ interests, reducedMotion }) => {
  if (interests.length === 0) return null;

  return (
    <section id="beyond" className="py-24 md:py-32 border-t border-white/10 bg-[#05060c]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-[#a855f7] tracking-wider mb-2">
              06. Beyond Engineering
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Interests, Curiosity & Personal Side
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Personal spaces reserved for Diwaker’s hobbies, technology exploration, and future
              aspirations outside of his diploma syllabus.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {interests.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="p-7 rounded-2xl bg-[#0a0d17] border border-white/10 hover:border-[#a855f7]/50 transition-colors duration-200 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-400 mb-3">
                    <span>{item.note}</span>
                    {item.isPlaceholder && (
                      <span className="text-[#a855f7]">Editable Placeholder</span>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{item.summary}</p>
                </div>
                <div className="h-px w-full bg-gradient-to-r from-[#a855f7]/60 to-transparent" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
