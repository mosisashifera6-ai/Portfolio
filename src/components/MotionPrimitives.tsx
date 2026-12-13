import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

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

interface SectionHeadingProps {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: EASE_SMOOTH }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}
    >
      <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#485b4f] dark:text-[#c2d6c9]">
        {kicker}
      </p>
      <h2 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-[0.04em] leading-[0.92] text-[#0f572a] dark:text-[#86efac] sm:text-6xl lg:text-7xl text-balance-heading">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#485b4f] dark:text-[#c2d6c9]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
