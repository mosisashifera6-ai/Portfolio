import { useRef, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function SectionReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 20,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface OutlineFillTitleProps {
  text: string;
  className?: string;
  strokeColorClass?: string;
  fillColorClass?: string;
}

/**
 * Scroll-driven hollow outline-to-solid fill display title.
 * Enters as crisp outlined typography and fills horizontally as the user scrolls.
 */
export function OutlineFillTitle({
  text,
  className = 'font-display text-5xl font-extrabold uppercase tracking-[0.04em] leading-[0.9] sm:text-6xl lg:text-7xl',
  strokeColorClass = 'text-transparent [-webkit-text-stroke:1.5px_#0f572a] dark:[-webkit-text-stroke:1.5px_#86efac] opacity-45',
  fillColorClass = 'text-[#0f572a] dark:text-[#86efac]',
}: OutlineFillTitleProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'start 0.42'],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(0 100% 0 0)', 'inset(0 0% 0 0)']
  );

  if (prefersReducedMotion) {
    return <div className={`${className} ${fillColorClass}`}>{text}</div>;
  }

  return (
    <div ref={containerRef} className="relative inline-block">
      <span aria-hidden="true" className={`block select-none ${className} ${strokeColorClass}`}>
        {text}
      </span>
      <motion.span
        style={{ clipPath }}
        className={`absolute inset-0 block ${className} ${fillColorClass}`}
      >
        {text}
      </motion.span>
    </div>
  );
}

interface SectionHeadingProps {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  outlineFill?: boolean;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  outlineFill = true,
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: EASE_SMOOTH }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#485b4f] dark:text-[#c2d6c9]">
        {kicker}
      </p>
      <h2 className="mt-2 text-balance-heading">
        {outlineFill ? (
          <OutlineFillTitle text={title} />
        ) : (
          <span className="font-display text-5xl font-extrabold uppercase tracking-[0.04em] leading-[0.92] text-[#0f572a] dark:text-[#86efac] sm:text-6xl lg:text-7xl">
            {title}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
