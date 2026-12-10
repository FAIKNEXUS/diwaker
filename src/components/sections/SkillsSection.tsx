import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { SkillCategory, SkillDomain } from '../../data/portfolioContent';

interface SkillsSectionProps {
  skills: SkillDomain[];
  reducedMotion: boolean;
}

type DomainFilter = 'All' | SkillCategory;

const DOMAIN_TABS: DomainFilter[] = [
  'All',
  'Electrical Fundamentals',
  'Electrical Machines',
  'Electronics',
  'Electrical Systems',
  'Practical & Technical Learning',
];

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills, reducedMotion }) => {
  const [activeDomain, setActiveDomain] = useState<DomainFilter>('All');

  const availableTabs = useMemo(() => {
    const present = new Set(skills.map((s) => s.domain));
    return DOMAIN_TABS.filter((tab) => tab === 'All' || present.has(tab));
  }, [skills]);

  const groupedByCategory = useMemo(() => {
    const categoriesToShow =
      activeDomain === 'All'
        ? availableTabs.filter((t): t is SkillCategory => t !== 'All')
        : [activeDomain];

    return categoriesToShow
      .map((category) => ({
        category,
        items: skills.filter((s) => s.domain === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [skills, activeDomain, availableTabs]);

  if (skills.length === 0) return null;

  return (
    <section id="skills" className="py-24 md:py-32 border-t border-white/10 bg-[#030306]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col gap-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-[#00d4ff] tracking-wider mb-2">03. Skills</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                EEE Foundational Knowledge & Learning Areas
              </h2>
            </div>
            <p className="text-sm text-slate-400 max-w-md">
              Core electrical and electronics subjects currently being studied and practiced as part
              of my diploma coursework.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0a0d17] border border-white/10 w-fit"
          >
            {availableTabs.map((tab) => {
              const active = activeDomain === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveDomain(tab)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#00d4ff] text-[#030306] font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Skill Category Panels (No fake percentage bars) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {groupedByCategory.map((group, gIdx) => (
            <motion.div
              key={group.category}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: gIdx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`p-7 rounded-2xl bg-[#090b13] border border-white/10 flex flex-col justify-between gap-6 ${
                activeDomain !== 'All' ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {group.category}
                  </h3>
                  <span className="text-xs font-mono text-[#00d4ff] tabular-nums">
                    {group.items.length} {group.items.length === 1 ? 'Topic' : 'Topics'}
                  </span>
                </div>

                <ul className="space-y-4">
                  {group.items.map((item) => (
                    <li key={item.id} className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm sm:text-base font-medium text-white">
                          {item.title}
                        </span>
                        <span
                          className={`text-xs font-mono ${
                            item.isPlaceholder ? 'text-[#a855f7]' : 'text-slate-400'
                          }`}
                        >
                          {item.isPlaceholder ? 'Editable Slot' : item.stage}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {item.focusNote}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-[#00d4ff]/50 via-[#9333ea]/40 to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
