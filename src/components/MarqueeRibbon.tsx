import { useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { ProjectBlueprint } from './ProjectBlueprint';

interface MarqueeRibbonProps {
  items: string[];
}

export function MarqueeRibbon({ items }: MarqueeRibbonProps) {
  const prefersReducedMotion = useReducedMotion();
  const track = [...items, ...items, ...items];
  const showcaseProjects = [
    ...portfolioData.projects.items,
    ...portfolioData.projects.items,
    ...portfolioData.projects.items,
  ];

  return (
    <div className="relative overflow-hidden border-y border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#eefcf3] dark:bg-[#0d130f]">
      {/* Row 1: Continuous Capabilities & Tech Wordmark Stream */}
      <div
        aria-hidden="true"
        className="border-b border-[#0f572a]/10 dark:border-[#86efac]/10 py-3.5"
      >
        <div
          className={`flex w-max items-center gap-8 text-xs font-bold tracking-[0.16em] uppercase text-[#485b4f] dark:text-[#c2d6c9] ${
            prefersReducedMotion ? '' : 'animate-[marquee_34s_linear_infinite]'
          }`}
        >
          {track.map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#00e755]">&middot;</span>
            </span>
          ))}
        </div>
      </div>

      {/* Row 2: Horizontal Scrolling Architectural Preview Strip */}
      <div className="group py-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,#000_5%,#000_95%,transparent_100%)]">
        <div
          className={`flex w-max items-stretch gap-4 ${
            prefersReducedMotion
              ? ''
              : 'animate-[marquee-reverse_46s_linear_infinite] group-hover:[animation-play-state:paused]'
          }`}
        >
          {showcaseProjects.map((project, idx) => (
            <a
              key={`${project.id}-${idx}`}
              href="#projects"
              className="flex w-[260px] sm:w-[300px] shrink-0 flex-col overflow-hidden rounded-[8px] border border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#e5f5eb]/65 dark:bg-[#141d17] transition-transform duration-300 hover:-translate-y-1 hover:border-[#00e755]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755]"
            >
              <div className="h-[130px] overflow-hidden">
                <ProjectBlueprint project={project} />
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-[#0f572a]/10 dark:border-[#86efac]/10 px-3.5 py-2.5">
                <span className="font-display text-lg font-bold uppercase tracking-[0.04em] text-[#0f572a] dark:text-[#86efac] truncate">
                  {project.name}
                </span>
                <span className="font-mono-code text-[11px] font-semibold text-[#0f572a] dark:text-[#00e755] shrink-0">
                  {project.index}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
