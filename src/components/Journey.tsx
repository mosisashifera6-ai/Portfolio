import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

export function Journey() {
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(
    portfolioData.journey.milestones[0].id
  );
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="journey"
      className="bg-halftone-dots border-t border-[#0f572a]/12 dark:border-[#86efac]/12 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <SectionHeading
              kicker={portfolioData.journey.sectionTitle}
              title={portfolioData.journey.headline}
            />

            <SectionReveal delay={0.1} className="mt-8">
              <div className="rounded-[6px] border border-[#0f572a]/16 dark:border-[#86efac]/16 bg-[#eefcf3] dark:bg-[#101612] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-[#0f572a]/16 dark:border-[#86efac]/20 bg-[#e5f5eb] dark:bg-[#1a221d] text-[#0f572a] dark:text-[#00e755]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0f572a] dark:text-[#00e755]">
                      {portfolioData.journey.education.stage}
                    </p>
                    <h3 className="font-display text-3xl font-extrabold uppercase tracking-[0.04em] leading-none text-[#16301f] dark:text-[#f0fdf4] mt-1">
                      {portfolioData.journey.education.institution}
                    </h3>
                  </div>
                </div>

                <div className="mt-5 space-y-1 border-t border-[#0f572a]/12 dark:border-[#86efac]/12 pt-4">
                  <p className="text-sm font-semibold text-[#16301f] dark:text-[#f0fdf4]">
                    {portfolioData.journey.education.program}
                  </p>
                  <p className="text-xs text-[#485b4f] dark:text-[#c2d6c9]">
                    {portfolioData.journey.education.role} ·{' '}
                    {portfolioData.journey.education.location}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
                  {portfolioData.journey.education.description}
                </p>
              </div>
            </SectionReveal>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <ol className="relative space-y-4">
              {portfolioData.journey.milestones.map((milestone, index) => {
                const isActive = activeMilestoneId === milestone.id;
                return (
                  <motion.li
                    key={milestone.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveMilestoneId(milestone.id)}
                      className={`w-full text-left rounded-[6px] border p-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755] ${
                        isActive
                          ? 'border-[#00e755]/70 bg-[#eefcf3] dark:bg-[#101612]'
                          : 'border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#eefcf3]/70 dark:bg-[#101612]/70 hover:border-[#0f572a]/35 dark:hover:border-[#86efac]/35'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0f572a] dark:text-[#00e755]">
                          <span className="font-mono-code tabular-nums">
                            0{index + 1}
                          </span>
                          <span aria-hidden="true" className="mx-1.5">
                            ·
                          </span>
                          <span>{milestone.phase}</span>
                        </p>
                        <span className="text-xs text-[#485b4f] dark:text-[#c2d6c9]">
                          {milestone.institutionOrContext}
                        </span>
                      </div>

                      <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#16301f] dark:text-[#f0fdf4]">
                        {milestone.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
                        {milestone.description}
                      </p>

                      <p className="mt-3 font-mono-code text-xs text-[#485b4f] dark:text-[#c2d6c9]">
                        {milestone.highlights.join(' · ')}
                      </p>
                    </button>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
