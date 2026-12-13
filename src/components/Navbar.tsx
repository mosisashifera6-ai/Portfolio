import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Download } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

function KineticNavLink({
  href,
  label,
  isActive,
  onClick,
  isMobile = false,
}: {
  href: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
  isMobile?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const letters = label.split('');

  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative block overflow-hidden whitespace-nowrap shrink-0 uppercase font-bold tracking-[0.09em] leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755] rounded ${
        isMobile
          ? 'text-[clamp(1.75rem,7vw,2.75rem)] text-black dark:text-[#00e755] py-1'
          : `text-[0.78rem] py-1.5 ${
              isActive
                ? 'text-[#0f572a] dark:text-[#00e755]'
                : 'text-[#526158] dark:text-[#c2d6c9] hover:text-[#0f572a] dark:hover:text-[#86efac]'
            }`
      }`}
    >
      <span className="block leading-none">
        {letters.map((char, idx) => (
          <motion.span
            key={idx}
            animate={
              prefersReducedMotion
                ? undefined
                : { y: hovered ? '-105%' : '0%' }
            }
            transition={{
              duration: 0.24,
              delay: idx * 0.018,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </span>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 block leading-none ${
            isMobile ? 'text-white' : 'text-[#00e755]'
          }`}
        >
          {letters.map((char, idx) => (
            <motion.span
              key={idx}
              initial={{ y: '105%' }}
              animate={{ y: hovered ? '0%' : '105%' }}
              transition={{
                duration: 0.24,
                delay: idx * 0.018,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </span>
      )}
      {!isMobile && isActive && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-[#00e755]"
        />
      )}
    </a>
  );
}

function MorphThemeToggle({
  theme,
  onToggle,
}: {
  theme: Theme;
  onToggle: () => void;
}) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#0f572a]/14 dark:border-[#86efac]/16 text-[#16301f] dark:text-[#f0fdf4] hover:bg-[#0f572a]/10 dark:hover:bg-[#86efac]/10 active:scale-90 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755]"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-transform duration-500 ${
          isDark ? 'rotate-90' : 'rotate-[36deg]'
        }`}
      >
        <mask id="theme-moon-mask">
          <rect x="0" y="0" width="100%" height="100%" fill="white" />
          <circle
            cx={isDark ? '28' : '11'}
            cy={isDark ? '2' : '5'}
            r="8.5"
            fill="black"
            className="transition-all duration-500"
          />
        </mask>
        <circle
          cx="12"
          cy="12"
          r={isDark ? '5' : '8'}
          fill="currentColor"
          mask="url(#theme-moon-mask)"
          className="transition-all duration-300"
        />
        <g
          stroke="currentColor"
          className={`transition-opacity duration-300 ${
            isDark ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </g>
      </svg>
    </button>
  );
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
          scrolled
            ? 'bg-[#eefcf3]/95 dark:bg-[#101612]/95 backdrop-blur-md border-[#0f572a]/14 dark:border-[#86efac]/16'
            : 'bg-[#eefcf3]/85 dark:bg-[#101612]/85 backdrop-blur-sm border-[#0f572a]/10 dark:border-[#86efac]/12'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-10">
          {/* Zone 1: Custom M Emblem + MOSISA Wordmark */}
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            className="relative z-[60] inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755] rounded px-1"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M5 29V11.5C5 8.5 9.2 7.5 11 10.2L18 20.5L25 10.2C26.8 7.5 31 8.5 31 11.5V29"
                stroke="#00e755"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-sans text-base font-extrabold tracking-[0.04em] uppercase text-[#0f572a] dark:text-[#86efac]">
              MOSISA
            </span>
          </a>

          {/* Zone 2: Full Navigation Bar Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {portfolioData.navigation.map((item) => (
              <KineticNavLink
                key={item.id}
                href={`#${item.id}`}
                label={item.label}
                isActive={activeSection === item.id}
                onClick={() => handleNavClick(item.id)}
              />
            ))}
          </nav>

          {/* Zone 3: Theme Toggle + Download CV + Mobile Hamburger */}
          <div className="relative z-[60] flex items-center gap-3 shrink-0">
            <MorphThemeToggle theme={theme} onToggle={onToggleTheme} />

            <a
              href={portfolioData.personal.cvUrl}
              download={portfolioData.personal.cvDownloadName}
              className="hidden lg:inline-flex items-center gap-1.5 rounded-[4px] bg-[#00e755] px-4 py-2 text-xs font-bold tracking-[0.06em] uppercase text-black hover:opacity-90 active:scale-95 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="flex md:hidden h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-[#0f572a]/15 dark:border-[#86efac]/20 bg-[#eefcf3] dark:bg-[#101612] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755]"
            >
              <span
                className={`h-[2.5px] rounded-full bg-[#16301f] dark:bg-[#f0fdf4] transition-all duration-300 ${
                  mobileOpen ? 'w-6 translate-y-[8px] rotate-45' : 'w-5'
                }`}
              />
              <span
                className={`h-[2.5px] rounded-full bg-[#16301f] dark:bg-[#f0fdf4] transition-all duration-250 ${
                  mobileOpen ? 'w-5 -translate-x-3 opacity-0' : 'w-5'
                }`}
              />
              <span
                className={`h-[2.5px] rounded-full bg-[#16301f] dark:bg-[#f0fdf4] transition-all duration-300 ${
                  mobileOpen ? 'w-6 -translate-y-[8px] -rotate-45' : 'w-5'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Kinetic Mobile Menu Overlay */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-[#00e755] dark:bg-black px-6 transition-all duration-300 md:hidden ${
          mobileOpen
            ? 'opacity-100 visible pointer-events-auto'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col items-center gap-5">
          {portfolioData.navigation.map((item) => (
            <KineticNavLink
              key={item.id}
              href={`#${item.id}`}
              label={item.label}
              isActive={activeSection === item.id}
              onClick={() => handleNavClick(item.id)}
              isMobile
            />
          ))}
        </nav>

        <a
          href={portfolioData.personal.cvUrl}
          download={portfolioData.personal.cvDownloadName}
          onClick={() => setMobileOpen(false)}
          className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-black dark:bg-[#00e755] px-6 py-3 text-xs font-bold tracking-[0.08em] uppercase text-white dark:text-black"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download CV</span>
        </a>
      </div>
    </>
  );
}
