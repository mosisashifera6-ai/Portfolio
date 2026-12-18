import { Fragment, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Download } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';
import { PortraitCutout } from './PortraitCutout';
import { OutlineFillTitle } from './MotionPrimitives';

function ScrollWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.24, 1]);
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
    offset: ['start 0.75', 'end 0.9'],
  });

  const combinedText = `${portfolioData.about.paragraphs[0]} ${portfolioData.about.paragraphs[1]} ${portfolioData.about.paragraphs[2]}`;
  const words = combinedText.split(' ');

  return (
    <section
      id="about"
      ref={scrollContainerRef}
      className="bg-halftone-dots relative border-t border-[#0f572a]/12 dark:border-[#86efac]/12 py-20 lg:py-0 lg:h-[240vh]"
    >
      <div className="lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100vh-4rem)] lg:items-center lg:overflow-hidden">
        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-20 py-4 lg:py-12">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            {/* Left Column: Giant Condensed "ABOUT / ME" Title + Emerald Circle Portrait Card */}
            <div className="shrink-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#485b4f] dark:text-[#c2d6c9] mb-3">
                {portfolioData.about.sectionTitle}
              </p>

              <div className="font-display font-extrabold uppercase text-[#0f572a] dark:text-[#86efac]">
                <div>
                  <OutlineFillTitle
                    text="ABOUT"
                    className="font-display text-[clamp(4.8rem,10vw,8.2rem)] font-extrabold uppercase leading-[0.84] tracking-[0.03em] whitespace-nowrap"
                  />
                </div>

                <div className="mt-2 flex items-stretch gap-3 sm:gap-4">
                  <span className="text-[clamp(4.8rem,10vw,8.2rem)] leading-[0.84] tracking-[0.03em] self-center">
                    ME
                  </span>

                  {/* Dark Square Portrait Card with Solid Bright Emerald Circle & Stacked Name */}
                  <div className="group relative h-[140px] w-[140px] sm:h-[186px] sm:w-[186px] shrink-0 overflow-hidden rounded-[6px] border border-[#0f572a]/25 dark:border-[#86efac]/25 bg-[#0c140f] shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-1">
                    {/* Top-Left Stacked Typography */}
                    <div className="relative z-20 inline-flex flex-col items-start p-2.5 sm:p-3">
                      <span className="font-display text-lg sm:text-2xl font-extrabold leading-[0.85] tracking-[0.04em] text-[#86efac]">
                        MOSISA
                      </span>
                      <span className="mt-0.5 font-display text-xs sm:text-sm font-bold leading-none tracking-[0.06em] text-[#86efac]/90">
                        SHIFERA
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1 h-[2px] w-full bg-[#86efac]"
                      />
                    </div>

                    {/* Solid Bright #00e755 Emerald Circle Backdrop */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-[8%] top-[10%] h-[78%] w-[78%] rounded-full bg-[#00e755] shadow-[0_0_26px_rgba(0,231,85,0.45)] transition-transform duration-500 group-hover:scale-[1.04]"
                    />

                    {/* Subject Portrait Cutout Emerging in Front of the Circle */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-end pr-1">
                      <PortraitCutout
                        src={portfolioData.personal.portraitImage}
                        alt={portfolioData.personal.portraitAlt}
                        monogram={portfolioData.personal.monogram}
                        imgClassName="h-[118px] sm:h-[158px] w-auto object-contain object-bottom drop-shadow-[0_6px_14px_rgba(0,0,0,0.5)]"
                      />
                    </div>
                  </div>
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
