import { Code, Layers, TrendingUp } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeading } from './MotionPrimitives';
import { SpotlightCard } from './SpotlightCard';

const SERVICE_ICONS = [Code, Layers, TrendingUp];

export function Services() {
  return (
    <section
      id="services"
      className="bg-architectural-grid border-t border-[#0f572a]/12 dark:border-[#86efac]/12 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-20">
        <SectionHeading
          kicker="What I Do"
          title={portfolioData.services.sectionTitle}
          subtitle={portfolioData.services.subtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {portfolioData.services.items.map((service, index) => {
            const Icon = SERVICE_ICONS[index] ?? Code;
            return (
              <SpotlightCard key={service.index} delay={index * 0.08} className="p-6">
                <article className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#0f572a]/16 dark:border-[#86efac]/20 bg-[#e5f5eb] dark:bg-[#1a221d] text-[#0f572a] dark:text-[#00e755]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono-code text-xs font-semibold text-[#485b4f] dark:text-[#c2d6c9] tabular-nums">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-3xl font-bold uppercase tracking-[0.04em] text-[#0f572a] dark:text-[#86efac]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
                      {service.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-[#0f572a]/12 dark:border-[#86efac]/12 pt-4 font-mono-code text-xs text-[#485b4f] dark:text-[#c2d6c9]">
                    {service.focusAreas.join(' · ')}
                  </p>
                </article>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
