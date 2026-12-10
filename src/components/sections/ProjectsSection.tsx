import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../../data/portfolioContent';
import { SchematicPreview } from '../ui/SchematicPreview';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  reducedMotion: boolean;
}

type ProjectFilter = 'All' | ProjectItem['category'];

const PROJECT_FILTERS: ProjectFilter[] = [
  'All',
  'Electrical Experiments',
  'Wiring & Connections',
  'Machines & Measurements',
  'Electronic Circuits',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects, reducedMotion }) => {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const availableFilters = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    return PROJECT_FILTERS.filter((f) => f === 'All' || present.has(f));
  }, [projects]);

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((p) => p.category === filter);
  }, [projects, filter]);

  if (projects.length === 0) return null;

  return (
    <section id="projects" className="py-24 md:py-32 border-t border-white/10 bg-[#05060c]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col gap-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-[#00d4ff] tracking-wider mb-2">04. Projects</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Academic Experiments & Project Ideas
              </h2>
            </div>
            <p className="text-sm text-slate-400 max-w-md">
              Editable project ideas and study slots aligned with EEE diploma coursework—ready to be
              updated as actual builds are completed.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0a0d17] border border-white/10 w-fit"
          >
            {availableFilters.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab)}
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl bg-[#090b13] border border-white/10 hover:border-[#00d4ff]/50 transition-colors duration-200 overflow-hidden flex flex-col"
            >
              <SchematicPreview type={project.diagramType} />

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 mb-2.5">
                    <span className="text-[#00d4ff]">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className={project.isPlaceholder ? 'text-[#a855f7]' : 'tabular-nums'}>
                      {project.isPlaceholder ? 'Editable Idea' : project.year}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-white group-hover:text-[#00d4ff] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{project.summary}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-slate-400">
                    {project.isPlaceholder ? 'Placeholder Slot' : `${project.technicalScope.length} Specs`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00d4ff] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Inspect Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Inspector Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-[#0a0d17] border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <SchematicPreview type={selectedProject.diagramType} />

            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#030306]/85 border border-white/15 text-slate-200 hover:text-white hover:border-[#00d4ff] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                <span className="text-[#00d4ff]">{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedProject.year}</span>
                {selectedProject.isPlaceholder && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#a855f7]">Editable Project Idea / Placeholder</span>
                  </>
                )}
              </div>

              <h3 id="project-modal-title" className="font-display text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs font-mono text-slate-400 mb-2">Study / Technical Scope</p>
                <p className="text-sm text-slate-200">
                  {selectedProject.technicalScope.join('  ·  ')}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs font-mono text-slate-400 mb-2">Status & Notes</p>
                <p className="text-sm text-slate-300 leading-relaxed">{selectedProject.outcome}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
