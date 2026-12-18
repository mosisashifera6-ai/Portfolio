import { motion, useReducedMotion } from 'motion/react';
import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const KINETIC_LETTERS = ['M', 'O', 'S', 'I', 'S', 'A'];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="relative -mt-6 rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#86efac]/18 bg-[#0b100d] text-[#f0fdf4] pt-14 pb-10 shadow-[0_-18px_48px_rgba(0,0,0,0.28)] overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.05em] text-[#86efac]">
              {portfolioData.personal.name}
            </p>
            <p className="mt-1 text-xs text-[#c2d6c9]">
              Full-Stack Developer &middot; Computer Science Student at{' '}
              {portfolioData.personal.university}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-xs font-bold uppercase tracking-[0.08em] text-[#c2d6c9]"
          >
            {portfolioData.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hover:text-[#00e755] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={portfolioData.personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#86efac]/18 text-[#c2d6c9] hover:border-[#00e755] hover:text-[#00e755] transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#86efac]/18 text-[#c2d6c9] hover:border-[#00e755] hover:text-[#00e755] transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.personal.socials.email}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#86efac]/18 text-[#c2d6c9] hover:border-[#00e755] hover:text-[#00e755] transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.personal.socials.telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#86efac]/18 text-[#c2d6c9] hover:border-[#00e755] hover:text-[#00e755] transition-colors"
            >
              <Send className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Kinetic Geometric Wordmark Strip inspired by animated closing band */}
        <div
          aria-hidden="true"
          className="mt-10 grid grid-cols-6 gap-2 sm:gap-4 border-y border-[#86efac]/12 py-6 select-none"
        >
          {KINETIC_LETTERS.map((letter, idx) => {
            const isCircle = idx % 2 === 1;
            return (
              <motion.div
                key={`${letter}-${idx}`}
                initial={prefersReducedMotion ? false : { y: 18, opacity: 0.4 }}
                whileInView={prefersReducedMotion ? undefined : { y: 0, opacity: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -6, rotate: idx % 2 === 0 ? -4 : 4, scale: 1.04 }
                }
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex h-14 sm:h-20 items-center justify-center font-display text-4xl sm:text-6xl font-extrabold tracking-[0.04em] transition-colors ${
                  isCircle
                    ? 'rounded-full bg-[#00e755] text-black'
                    : 'rounded-[10px] border border-[#86efac]/30 bg-[#142018] text-[#86efac]'
                }`}
              >
                {letter}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-[#c2d6c9] sm:flex-row sm:items-center sm:justify-between">
          <p>{portfolioData.footer.tagline}</p>
          <p className="tabular-nums">
            &copy; {currentYear} {portfolioData.personal.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
