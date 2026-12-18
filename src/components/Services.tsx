import { motion, useReducedMotion } from 'motion/react';
import { Code, Layers, TrendingUp } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { OutlineFillTitle } from './MotionPrimitives';

const SERVICE_ICONS = [Code, Layers, TrendingUp];

export function Services() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative -mt-6 rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#0f572a]/16 dark:border-[#86efac]/18 bg-[#e5f5eb] dark:bg-[#161f19] py-20 sm:py-28 shadow-[0_-18px_48px_rgba(0,0,0,0.12)]"
    >
      <div className="mx-auto max-w-[1220px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#485b4f] dark:text-[#c2d6c9]">
              What I Do
            </p>
            <h2 className="mt-2">
              <OutlineFillTitle
                text="SERVICES"
                className="font-display text-[clamp(3.8rem,9vw,7.4rem)] font-extrabold uppercase leading-[0.86] tracking-[0.04em]"
              />
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
            {portfolioData.services.subtitle}
          </p>
        </div>

        {/* Sequentially Illuminated Numbered Service Rows */}
        <div className="mt-14 divide-y divide-[#0f572a]/14 dark:divide-[#86efac]/14 border-y border-[#0f572a]/14 dark:border-[#86efac]/14">
          {portfolioData.services.items.map((service, index) => {
            const Icon = SERVICE_ICONS[index] ?? Code;
            return (
              <motion.article
                key={service.index}
                initial={
                  prefersReducedMotion ? false : { opacity: 0.25, y: 22 }
                }
                whileInView={
                  prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                }
                viewport={{ once: false, amount: 0.35 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group grid grid-cols-1 gap-5 py-8 sm:py-10 md:grid-cols-12 md:items-center transition-colors hover:bg-[#eefcf3]/55 dark:hover:bg-[#1d2921]/70 px-3 sm:px-5 rounded-[6px]"
              >
                {/* Index & Icon */}
                <div className="md:col-span-2 flex items-center gap-4">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold leading-none text-[#0f572a] dark:text-[#00e755] tabular-nums">
                    {service.index}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#0f572a]/18 dark:border-[#86efac]/20 bg-[#eefcf3] dark:bg-[#101612] text-[#0f572a] dark:text-[#00e755] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                {/* Title & Description */}
                <div className="md:col-span-6">
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.04em] leading-none text-[#0f572a] dark:text-[#86efac]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
                    {service.description}
                  </p>
                </div>

                {/* Focus Areas */}
                <div className="md:col-span-4 md:text-right">
                  <p className="font-mono-code text-xs leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
                    {service.focusAreas.join(' · ')}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
