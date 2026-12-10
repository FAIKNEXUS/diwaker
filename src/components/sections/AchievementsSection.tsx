import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AchievementItem } from '../../data/portfolioContent';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({ achievements }) => {
  const [expandedId, setExpandedId] = useState<string | null>(achievements[0]?.id ?? null);

  if (achievements.length === 0) return null;

  const allPlaceholders = achievements.every((item) => item.isPlaceholder);

  return (
    <section id="achievements" className="py-24 md:py-32 border-t border-white/10 bg-[#030306]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono text-[#00d4ff] tracking-wider mb-2">05. Achievements</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Certificates, Competitions & Milestones
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            {allPlaceholders
              ? 'No verified certificates or awards have been added yet. Placeholder slots are reserved below for upcoming milestones.'
              : 'Verified certificates, workshops, technical competitions, and personal milestones.'}
          </p>
        </div>

        <div className="rounded-2xl bg-[#090b13] border border-white/10 divide-y divide-white/10">
          {achievements.map((item, idx) => {
            const isOpen = expandedId === item.id;
            return (
              <div key={item.id} className="transition-colors duration-150">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-6 hover:bg-white/[0.02] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 mb-1.5">
                      <span className="text-[#00d4ff] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.type}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.issuer}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.date}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white truncate">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    {item.isPlaceholder && (
                      <span className="hidden sm:inline text-xs font-mono text-[#a855f7]">
                        Editable Placeholder
                      </span>
                    )}
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#00d4ff]' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-slate-300 leading-relaxed max-w-3xl">
                    {item.summary}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
