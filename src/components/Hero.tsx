import { motion, useReducedMotion } from 'motion/react';
import { Hand } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { PortraitCutout } from './PortraitCutout';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const titleChars = portfolioData.hero.name.toUpperCase().split('');

  return (
    <section
      id="home"
      className="bg-architectural-grid relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-12"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col items-center justify-between gap-12 px-6 sm:px-10 lg:flex-row lg:gap-16 lg:px-16">
        {/* Left Column: Clean Typography & Two Side-by-Side CTAs */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left max-w-xl">
          <p className="flex items-center gap-2 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#526158] dark:text-[#c2d6c9]">
            <Hand className="h-4 w-4 text-[#526158] dark:text-[#00e755] animate-wave-hand" aria-hidden="true" />
            <span>{portfolioData.hero.eyebrow}</span>
          </p>

          <h1 className="mt-3 font-display text-[clamp(3.3rem,7.2vw,5.4rem)] font-extrabold uppercase leading-[0.95] tracking-[0.03em] text-[#0f572a] dark:text-[#86efac]">
            {titleChars.map((char, idx) => (
              <span key={idx} className="inline-block overflow-hidden align-bottom pb-[0.04em]">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.02,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              </span>
            ))}
          </h1>

          <p className="mt-4 max-w-[460px] text-sm sm:text-base leading-[1.68] text-[#526158] dark:text-[#c2d6c9]">
            {portfolioData.hero.description}
          </p>

          {/* Two Action Buttons matching the screenshot */}
          <div className="mt-7 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center">
            <a
              href={portfolioData.hero.primaryCta.href}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] bg-[#00e755] px-7 py-3 text-xs sm:text-sm font-semibold text-black hover:opacity-90 active:scale-95 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755]"
            >
              {portfolioData.hero.primaryCta.label}
            </a>

            <a
              href={portfolioData.hero.secondaryCta.href}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-[#16301f]/45 dark:border-[#f0fdf4]/45 bg-transparent px-7 py-3 text-xs sm:text-sm font-medium text-[#16301f] dark:text-[#f0fdf4] hover:border-[#0f572a] hover:bg-[#0f572a]/5 dark:hover:bg-[#86efac]/10 active:scale-95 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755]"
            >
              {portfolioData.hero.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* Right Column: Clean Cutout Portrait Directly on the Grid */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full max-w-[440px] shrink-0 items-end justify-center"
        >
          <PortraitCutout
            src={portfolioData.personal.portraitImage}
            alt={portfolioData.personal.portraitAlt}
            monogram={portfolioData.personal.monogram}
          />
        </motion.div>
      </div>
    </section>
  );
}
