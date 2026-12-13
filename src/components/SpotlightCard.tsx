import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hoverY?: number;
}

export function SpotlightCard({
  children,
  className = '',
  delay = 0,
  hoverY = -3,
}: SpotlightCardProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={prefersReducedMotion ? undefined : { y: hoverY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden rounded-[6px] border border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#eefcf3] dark:bg-[#101612] transition-colors hover:border-[#00e755]/65 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(0, 231, 85, 0.10), transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
