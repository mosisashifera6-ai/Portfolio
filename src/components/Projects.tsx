import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowUpRight, Eye, Github } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { OutlineFillTitle } from './MotionPrimitives';
import { ProjectBlueprint } from './ProjectBlueprint';
import { ProjectModal } from './ProjectModal';

function StackedProjectCard({
  project,
  index,
  total,
  containerProgress,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  containerProgress: MotionValue<number>;
  onSelect: (project: ProjectItem) => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  // Scale down cards behind as subsequent cards stack on top
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const startRange = index / total;
  const scale = useTransform(
    containerProgress,
    [startRange, 1],
    [1, targetScale]
  );

  // Subtle top offset creates visible stacked card deck edge
  const stickyTopOffset = 88 + index * 18;

  return (
    <div
      className="sticky"
      style={{
        top: `${stickyTopOffset}px`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={prefersReducedMotion ? undefined : { scale, transformOrigin: 'top center' }}
        className="overflow-hidden rounded-[16px] sm:rounded-[20px] border border-[#0f572a]/20 dark:border-[#86efac]/25 bg-[#eefcf3] dark:bg-[#121a15] shadow-[0_24px_60px_rgba(0,0,0,0.22)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.58)]"
      >
        {/* Top Header Bar: Number + Name + Action Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0f572a]/12 dark:border-[#86efac]/14 px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex items-center gap-4 sm:gap-5">
            <span className="font-display text-4xl sm:text-5xl font-extrabold leading-none text-[#0f572a] dark:text-[#00e755] tabular-nums">
              {project.index}
            </span>
            <div>
              <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-[0.04em] leading-none text-[#0f572a] dark:text-[#86efac]">
                {project.name}
              </h3>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#485b4f] dark:text-[#c2d6c9]">
                <span>{project.collaboration}</span>
                <span aria-hidden="true" className="mx-1.5">
                  &middot;
                </span>
                <span>{project.status}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[4px] border border-[#0f572a]/35 dark:border-[#86efac]/40 bg-[#00e755] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-black hover:opacity-90 active:scale-95 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755]"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <a
              href={project.repoUrl ?? portfolioData.personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                project.repoUrl
                  ? `${project.name} GitHub repository`
                  : 'Mosisa Shifera GitHub profile'
              }
              title={
                project.repoUrl
                  ? `${project.name} repository`
                  : 'Repository in development — view GitHub profile'
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#0f572a]/18 dark:border-[#86efac]/22 text-[#0f572a] dark:text-[#86efac] hover:border-[#00e755] hover:text-[#00e755] transition-colors"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Multi-Panel Visual Showcase Grid (1 Main Left + 2 Stacked Right Panels) */}
        <div className="grid grid-cols-1 gap-3.5 p-4 sm:p-6 lg:grid-cols-12">
          {/* Main Left Visual Blueprint & Overview */}
          <div className="lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#e5f5eb]/60 dark:bg-[#0d1410]">
            <div className="flex-1 min-h-[180px]">
              <ProjectBlueprint project={project} />
            </div>
            <div className="border-t border-[#0f572a]/10 dark:border-[#86efac]/12 p-4 sm:p-5">
              <p className="text-xs sm:text-sm leading-relaxed text-[#16301f] dark:text-[#f0fdf4]">
                {project.summary}
              </p>
            </div>
          </div>

          {/* Right Stacked Detail Panels */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            <div className="flex-1 rounded-[12px] border border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#e5f5eb]/70 dark:bg-[#17221b] p-4 sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f572a] dark:text-[#00e755]">
                Key Features & Scope
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
                {project.highlights.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="font-mono-code font-bold text-[#0f572a] dark:text-[#00e755]"
                    >
                      &rsaquo;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[12px] border border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#e5f5eb]/70 dark:bg-[#17221b] p-4 sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f572a] dark:text-[#86efac]">
                Technology Stack
              </p>
              <p className="mt-2 font-mono-code text-xs leading-relaxed text-[#16301f] dark:text-[#f0fdf4]">
                {project.technologies.join(' · ')}
              </p>
              {project.languagesPlanned && (
                <p className="mt-2 text-[11px] text-[#485b4f] dark:text-[#c2d6c9]">
                  <span className="font-semibold text-[#16301f] dark:text-[#f0fdf4]">
                    Languages:
                  </span>{' '}
                  {project.languagesPlanned.join(' · ')}
                </p>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const stackRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  const items = portfolioData.projects.items;

  return (
    <section
      id="projects"
      className="relative -mt-6 rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#0f572a]/16 dark:border-[#86efac]/18 bg-[#eefcf3] dark:bg-[#0b100d] pt-20 pb-28 sm:pt-28 sm:pb-36 shadow-[0_-18px_48px_rgba(0,0,0,0.18)]"
    >
      <div className="mx-auto max-w-[1220px] px-6 sm:px-10">
        {/* Centered Hollow-to-Solid Outline Heading */}
        <div className="text-center mb-14 sm:mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#485b4f] dark:text-[#c2d6c9]">
            {portfolioData.projects.subtitle}
          </p>
          <div className="mt-3">
            <OutlineFillTitle
              text="PROJECTS"
              className="font-display text-[clamp(4.2rem,10vw,8.2rem)] font-extrabold uppercase tracking-[0.04em] leading-[0.86]"
            />
          </div>
        </div>

        {/* Sticky Stacked Card Deck */}
        <div ref={stackRef} className="relative space-y-12 sm:space-y-16">
          {items.map((project, index) => (
            <StackedProjectCard
              key={project.id}
              project={project}
              index={index}
              total={items.length}
              containerProgress={scrollYProgress}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
