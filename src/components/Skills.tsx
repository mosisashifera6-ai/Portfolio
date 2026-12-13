import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  portfolioData,
  type SkillCategory,
  type SkillItem,
  type SkillStage,
} from '../data/portfolio';
import { SectionHeading } from './MotionPrimitives';

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Frontend',
  'Backend',
  'Databases',
  'Tools',
  'Interests',
];

const STAGES: Array<'all' | SkillStage> = ['all', 'using', 'building', 'exploring'];

function getCategoryIcon(category: SkillCategory, name: string) {
  if (name.includes('AI')) return Cpu;
  if (name.includes('Marketing')) return Globe;
  if (name.includes('UI/UX')) return Sparkles;
  switch (category) {
    case 'Frontend':
      return Code2;
    case 'Backend':
      return Server;
    case 'Databases':
      return Database;
    case 'Tools':
      return Wrench;
    case 'Interests':
      return Layers;
    default:
      return Terminal;
  }
}

function getStageIndicatorClass(stage: SkillStage) {
  switch (stage) {
    case 'using':
      return 'text-[#0f572a] dark:text-[#00e755]';
    case 'building':
      return 'text-[#16301f] dark:text-[#86efac]';
    case 'exploring':
      return 'text-[#485b4f] dark:text-[#c2d6c9]';
  }
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');
  const [activeStage, setActiveStage] = useState<'all' | SkillStage>('all');
  const prefersReducedMotion = useReducedMotion();

  const filteredSkills = useMemo(() => {
    return portfolioData.skills.items.filter((skill) => {
      const catMatch = activeCategory === 'All' || skill.category === activeCategory;
      const stageMatch = activeStage === 'all' || skill.stage === activeStage;
      return catMatch && stageMatch;
    });
  }, [activeCategory, activeStage]);

  const countsByStage = useMemo(() => {
    return {
      using: portfolioData.skills.items.filter((s) => s.stage === 'using').length,
      building: portfolioData.skills.items.filter((s) => s.stage === 'building').length,
      exploring: portfolioData.skills.items.filter((s) => s.stage === 'exploring').length,
    };
  }, []);

  return (
    <section
      id="skills"
      className="bg-architectural-grid border-t border-[#0f572a]/12 dark:border-[#86efac]/12 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker={portfolioData.skills.sectionTitle}
            title="Technologies I use and explore."
            subtitle={portfolioData.skills.subtitle}
          />

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#485b4f] dark:text-[#c2d6c9]">
            <div>
              <span className="font-mono-code text-base font-bold text-[#0f572a] dark:text-[#00e755] tabular-nums">
                {countsByStage.using}
              </span>
              <span className="ml-1.5">Currently Using</span>
            </div>
            <span aria-hidden="true" className="text-[#6c7e73]">
              /
            </span>
            <div>
              <span className="font-mono-code text-base font-bold text-[#16301f] dark:text-[#86efac] tabular-nums">
                {countsByStage.building}
              </span>
              <span className="ml-1.5">Learning & Building</span>
            </div>
            <span aria-hidden="true" className="text-[#6c7e73]">
              /
            </span>
            <div>
              <span className="font-mono-code text-base font-bold text-[#16301f] dark:text-[#f0fdf4] tabular-nums">
                {countsByStage.exploring}
              </span>
              <span className="ml-1.5">Exploring</span>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-[5px] border border-[#0f572a]/16 dark:border-[#86efac]/18 bg-[#e5f5eb] dark:bg-[#1a221d] p-1"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-[4px] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755] ${
                    selected
                      ? 'bg-[#00e755] text-black'
                      : 'text-[#485b4f] hover:text-[#16301f] dark:text-[#c2d6c9] dark:hover:text-[#f0fdf4]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Filter skills by experience stage"
            className="flex flex-wrap items-center gap-1.5 rounded-[5px] border border-[#0f572a]/16 dark:border-[#86efac]/18 bg-[#e5f5eb] dark:bg-[#1a221d] p-1"
          >
            {STAGES.map((stage) => {
              const selected = activeStage === stage;
              const label =
                stage === 'all' ? 'All Stages' : portfolioData.skills.stageLabels[stage];
              return (
                <button
                  key={stage}
                  type="button"
                  onClick={() => setActiveStage(stage)}
                  className={`min-h-[36px] rounded-[4px] px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755] ${
                    selected
                      ? 'bg-[#16301f] text-[#f0fdf4] dark:bg-[#86efac] dark:text-[#101612]'
                      : 'text-[#485b4f] hover:text-[#16301f] dark:text-[#c2d6c9] dark:hover:text-[#f0fdf4]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        {filteredSkills.length === 0 ? (
          <div className="mt-10 rounded-[6px] border border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#e5f5eb] dark:bg-[#1a221d] p-10 text-center">
            <p className="text-sm text-[#485b4f] dark:text-[#c2d6c9]">
              No skills match this combination of category and stage.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setActiveStage('all');
              }}
              className="mt-4 inline-flex items-center rounded-[4px] bg-[#00e755] px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-black cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill: SkillItem, index: number) => {
              const Icon = getCategoryIcon(skill.category, skill.name);
              return (
                <motion.div
                  key={`${skill.category}-${skill.name}`}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(index * 0.02, 0.22),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  className="rounded-[6px] border border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#eefcf3]/90 dark:bg-[#1a221d]/85 p-5 transition-colors hover:border-[#00e755]/70"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#0f572a]/14 dark:border-[#86efac]/18 bg-[#e5f5eb] dark:bg-[#101612] text-[#0f572a] dark:text-[#00e755]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase tracking-[0.04em] leading-none text-[#16301f] dark:text-[#f0fdf4]">
                        {skill.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#485b4f] dark:text-[#c2d6c9]">
                        <span>{skill.category}</span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span className={`font-semibold ${getStageIndicatorClass(skill.stage)}`}>
                          {portfolioData.skills.stageLabels[skill.stage]}
                        </span>
                      </p>
                    </div>
                  </div>
                  <p className="mt-3.5 text-xs leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
                    {skill.note}
                  </p>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
