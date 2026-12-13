import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Clock, Github, Layers, X } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { ProjectBlueprint } from './ProjectBlueprint';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#101612]/80 backdrop-blur-xs"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[6px] border border-[#0f572a]/20 dark:border-[#86efac]/20 bg-[#eefcf3] dark:bg-[#101612] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0f572a] dark:text-[#00e755]">
                  <span>{project.index}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{project.category}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{project.status}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-4xl font-extrabold uppercase tracking-[0.04em] text-[#0f572a] dark:text-[#86efac]"
                >
                  {project.name}
                </h3>
                <p className="mt-1 text-xs text-[#485b4f] dark:text-[#c2d6c9]">
                  {project.collaboration}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#0f572a]/16 dark:border-[#86efac]/18 text-[#485b4f] hover:text-[#16301f] dark:text-[#c2d6c9] dark:hover:text-[#f0fdf4] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-[4px] border border-[#0f572a]/14 dark:border-[#86efac]/14">
              <ProjectBlueprint project={project} />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
              {project.summary}
            </p>

            {project.languagesPlanned && project.languagesPlanned.length > 0 && (
              <div className="mt-5 border-t border-[#0f572a]/12 dark:border-[#86efac]/12 pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#16301f] dark:text-[#f0fdf4]">
                  Target Languages Planned
                </p>
                <p className="mt-1.5 text-sm text-[#485b4f] dark:text-[#c2d6c9]">
                  {project.languagesPlanned.join(' · ')}
                </p>
              </div>
            )}

            <div className="mt-5 grid grid-cols-1 gap-5 border-t border-[#0f572a]/12 dark:border-[#86efac]/12 pt-5 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0f572a] dark:text-[#00e755]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>In Progress</span>
                </div>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
                  {project.featureBreakdown.inProgress.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#00e755]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#16301f] dark:text-[#86efac]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Planned Functionality</span>
                </div>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
                  {project.featureBreakdown.planned.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#6c7e73]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {project.featureBreakdown.learningFocus && (
              <div className="mt-4 border-t border-[#0f572a]/12 dark:border-[#86efac]/12 pt-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0f572a] dark:text-[#86efac]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Learning Objective</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
                  {project.featureBreakdown.learningFocus.join(' · ')}
                </p>
              </div>
            )}

            <div className="mt-5 border-t border-[#0f572a]/12 dark:border-[#86efac]/12 pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#16301f] dark:text-[#f0fdf4]">
                Technologies
              </p>
              <p className="mt-1.5 font-mono-code text-xs text-[#485b4f] dark:text-[#c2d6c9]">
                {project.technologies.join(' · ')}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#0f572a]/12 dark:border-[#86efac]/12 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-[4px] border border-[#0f572a]/20 dark:border-[#86efac]/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#16301f] dark:text-[#f0fdf4] hover:border-[#00e755] transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Repository</span>
                  </a>
                ) : (
                  <a
                    href={portfolioData.personal.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-[4px] border border-[#0f572a]/20 dark:border-[#86efac]/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#16301f] dark:text-[#f0fdf4] hover:border-[#00e755] transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub Profile (Repo in progress)</span>
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[4px] bg-[#00e755] px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-black hover:opacity-90 transition-opacity"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center rounded-[4px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#485b4f] hover:text-[#16301f] dark:text-[#c2d6c9] dark:hover:text-[#f0fdf4] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
