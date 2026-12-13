import { useReducedMotion } from 'motion/react';

interface MarqueeRibbonProps {
  items: string[];
}

export function MarqueeRibbon({ items }: MarqueeRibbonProps) {
  const prefersReducedMotion = useReducedMotion();
  const track = [...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#eefcf3] dark:bg-[#101612] py-3.5"
    >
      <div
        className={`flex w-max items-center gap-8 text-xs font-bold tracking-[0.16em] uppercase text-[#485b4f] dark:text-[#c2d6c9] ${
          prefersReducedMotion ? '' : 'animate-[marquee_34s_linear_infinite]'
        }`}
      >
        {track.map((item, idx) => (
          <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span className="text-[#00e755]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
