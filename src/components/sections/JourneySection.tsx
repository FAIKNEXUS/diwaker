import React from 'react';
import { motion } from 'motion/react';
import { JourneyMilestone } from '../../data/portfolioContent';

interface JourneySectionProps {
  milestones: JourneyMilestone[];
  reducedMotion: boolean;
}

export const JourneySection: React.FC<JourneySectionProps> = ({ milestones, reducedMotion }) => {
  if (milestones.length === 0) return null;

  return (
    <section id="journey" className="py-24 md:py-32 border-t border-white/10 bg-[#05060c]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-mono text-[#00d4ff] tracking-wider mb-2">02. My Journey</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Learning Path in Electrical & Electronics Engineering
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            An honest look at where I am right now as an EEE diploma student—building fundamentals
            and working toward hands-on technical growth.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-[7px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#00d4ff] before:via-[#9333ea]/60 before:to-transparent">
          {milestones.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Timeline Circuit Node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[22px] sm:-left-[30px] top-6 w-3 h-3 rounded-full border-2 ${
                  item.isPlaceholder
                    ? 'bg-[#05060c] border-[#a855f7]'
                    : 'bg-[#00d4ff] border-[#00d4ff]'
                }`}
              />

              <div className="p-6 sm:p-7 rounded-2xl bg-[#0a0d17] border border-white/10 hover:border-[#00d4ff]/40 transition-colors duration-200">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 mb-3">
                  <span className="text-[#00d4ff] tabular-nums">{item.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.organization}</span>
                  {item.isPlaceholder && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#a855f7]">Editable Placeholder</span>
                    </>
                  )}
                </div>

                <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
