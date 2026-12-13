import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Eye, Github, Mouse } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { ProjectBlueprint } from './ProjectBlueprint';
import { ProjectModal } from './ProjectModal';

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  return (
    <article className="flex w-full lg:w-[340px] shrink-0 flex-col overflow-hidden rounded-[5px] border border-[#0f572a]/16 dark:border-[#86efac]/14 bg-[#eefcf3] dark:bg-[#101612] transition-colors hover:border-[#00e755]/70">
      <ProjectBlueprint project={project} />

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f572a] dark:text-[#86efac]">
            <span>{project.index}</span>
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>
            <span>{project.collaboration}</span>
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>
            <span>{project.status}</span>
          </p>

          <h3 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-[0.04em] leading-none text-[#0f572a] dark:text-[#86efac]">
            {project.name}
          </h3>

          <p className="mt-2.5 text-xs leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
            {project.summary}
          </p>

          {project.languagesPlanned && (
            <p className="mt-2.5 text-[11px] text-[#485b4f] dark:text-[#c2d6c9]">
              <span className="font-semibold text-[#16301f] dark:text-[#f0fdf4]">
                Languages:
              </span>{' '}
              {project.languagesPlanned.join(' · ')}
            </p>
          )}
        </div>

        <div className="mt-5 border-t border-[#0f572a]/12 dark:border-[#86efac]/12 pt-3.5">
          <p className="font-mono-code text-[11px] text-[#485b4f] dark:text-[#c2d6c9]">
            {project.technologies.join(' · ')}
          </p>

          <div className="mt-3.5 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0f572a] dark:text-[#00e755] hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755] rounded"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub repository`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#0f572a] dark:text-[#86efac] hover:scale-110 transition-transform"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : (
              <a
                href={portfolioData.personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mosisa Shifera GitHub profile"
                title="Repository in development — view GitHub profile"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#485b4f] dark:text-[#c2d6c9] hover:text-[#00e755] transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Smooth horizontal rail glide across the 4 project cards on desktop
  const x = useTransform(scrollYProgress, [0.05, 0.95], ['6%', '-32%']);

  return (
    <section
      id="projects"
      ref={trackRef}
      className="bg-architectural-grid relative border-t border-[#0f572a]/12 dark:border-[#86efac]/12 py-20 lg:py-0 lg:h-[240vh]"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:min-h-[600px] lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-20">
          {/* Centered Giant Condensed Heading */}
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#485b4f] dark:text-[#c2d6c9]">
              {portfolioData.projects.subtitle}
            </p>
            <h2 className="mt-2 font-display text-[clamp(3.75rem,8vw,6.8rem)] font-extrabold uppercase leading-[0.88] tracking-[0.04em] text-[#0f572a] dark:text-[#86efac]">
              Featured Projects
            </h2>
          </div>

          {/* Desktop Horizontal Scroll Rail with Edge Mask */}
          <div className="mt-10 hidden lg:block overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,#000_6%,#000_94%,transparent_100%)]">
            <motion.div
              style={prefersReducedMotion ? undefined : { x }}
              className="flex gap-7 py-3 will-change-transform"
            >
              {portfolioData.projects.items.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </motion.div>
          </div>

          {/* Mobile / Tablet Responsive Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:hidden">
            {portfolioData.projects.items.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="mt-7 hidden lg:flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.1em] text-[#485b4f] dark:text-[#c2d6c9] opacity-75">
            <Mouse className="h-4 w-4" aria-hidden="true" />
            <span>Scroll to glide through projects</span>
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
