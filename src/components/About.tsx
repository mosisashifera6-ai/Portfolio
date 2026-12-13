import { Fragment, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Download } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

function ScrollWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.28, 1]);
  return (
    <span className="relative inline-block mr-[0.26em]">
      <motion.span style={{ opacity }}>{word}</motion.span>
    </span>
  );
}

export function About() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ['start 0.7', 'end 0.9'],
  });

  const combinedText = `${portfolioData.about.paragraphs[0]} ${portfolioData.about.paragraphs[1]} ${portfolioData.about.paragraphs[2]}`;
  const words = combinedText.split(' ');

  return (
    <section
      id="about"
      ref={scrollContainerRef}
      className="bg-halftone-dots relative border-t border-[#0f572a]/12 dark:border-[#86efac]/12 py-20 lg:py-0 lg:h-[240vh]"
    >
      <div className="lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100vh-4rem)] lg:items-center">
        <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-20 py-4 lg:py-12">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            {/* Left Column: Giant Condensed "ABOUT / ME" Title with Inline Portrait Window */}
            <div className="shrink-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#485b4f] dark:text-[#c2d6c9] mb-3">
                {portfolioData.about.sectionTitle}
              </p>

              <div className="font-display text-[clamp(4.4rem,9vw,7.4rem)] font-extrabold uppercase leading-[0.88] tracking-[0.04em] text-[#0f572a] dark:text-[#86efac]">
                <div className="whitespace-nowrap">ABOUT</div>
                <div className="mt-1 flex items-center gap-2 sm:gap-3">
                  <div className="relative h-[0.78em] w-[1.25em] overflow-hidden rounded-[5px] border border-[#0f572a]/20 dark:border-[#86efac]/25 bg-[#101612] translate-y-[0.03em]">
                    <img
                      src={portfolioData.personal.portraitImage}
                      alt={portfolioData.personal.portraitAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <span>ME</span>
                </div>
              </div>

              <p className="mt-6 max-w-sm text-sm font-semibold text-[#16301f] dark:text-[#f0fdf4]">
                {portfolioData.about.headline}
              </p>

              {/* Professional Direction unboxed list */}
              <div className="mt-5 max-w-md flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs uppercase tracking-[0.08em] text-[#485b4f] dark:text-[#c2d6c9]">
                {portfolioData.about.directionAreas.map((area, index) => (
                  <Fragment key={area}>
                    <span>{area}</span>
                    {index < portfolioData.about.directionAreas.length - 1 && (
                      <span aria-hidden="true" className="text-[#00e755]">
                        ·
                      </span>
                    )}
                  </Fragment>
                ))}
              </div>

              <div className="mt-6">
                <a
                  href={portfolioData.personal.cvUrl}
                  download={portfolioData.personal.cvDownloadName}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-[4px] bg-[#00e755] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-black hover:opacity-90 active:scale-95 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            {/* Right Column: Scroll-Illuminated Narrative + Three Pillars */}
            <div className="flex-1 max-w-2xl space-y-8">
              <div>
                {prefersReducedMotion ? (
                  <p className="text-base sm:text-lg leading-[1.75] text-[#16301f] dark:text-[#f0fdf4]">
                    {combinedText}
                  </p>
                ) : (
                  <p className="text-base sm:text-lg leading-[1.75] text-[#16301f] dark:text-[#f0fdf4]">
                    {words.map((word, idx) => {
                      const start = idx / words.length;
                      const end = Math.min(1, start + 1 / words.length + 0.04);
                      return (
                        <ScrollWord
                          key={idx}
                          word={word}
                          range={[start, end]}
                          progress={scrollYProgress}
                        />
                      );
                    })}
                  </p>
                )}

                <p className="mt-4 text-sm leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
                  {portfolioData.about.paragraphs[3]}
                </p>
              </div>

              {/* Three Pillars */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {portfolioData.about.pillars.map((pillar, index) => (
                  <SpotlightCard key={pillar.index} delay={index * 0.06} className="p-4">
                    <span className="font-mono-code text-xs font-semibold text-[#0f572a] dark:text-[#00e755] tabular-nums">
                      {pillar.index}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#16301f] dark:text-[#f0fdf4]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
                      {pillar.description}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
