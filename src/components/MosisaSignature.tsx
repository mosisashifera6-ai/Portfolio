import { motion, useReducedMotion } from 'motion/react';

interface MosisaSignatureProps {
  className?: string;
  color?: string;
  accentColor?: string;
  duration?: number;
}

const SIGNATURE_STROKES: Array<{
  id: string;
  d: string;
  delay: number;
  duration: number;
  strokeWidth: number;
  isAccent?: boolean;
}> = [
  {
    id: 'm-stroke',
    d: 'M 36 102 C 44 76 53 45 60 34 C 66 28 72 68 80 92 C 88 72 98 44 106 36 C 112 31 114 78 118 102 C 121 108 131 101 142 90',
    delay: 0.08,
    duration: 0.62,
    strokeWidth: 4.4,
  },
  {
    id: 'o-stroke',
    d: 'M 142 90 C 150 76 158 68 166 68 C 152 68 144 84 150 98 C 156 108 172 104 176 88 C 179 75 170 66 162 69 C 170 76 178 82 188 88',
    delay: 0.66,
    duration: 0.36,
    strokeWidth: 4.1,
  },
  {
    id: 's1-stroke',
    d: 'M 188 88 C 195 78 202 70 205 66 C 212 76 221 88 214 100 C 208 107 197 103 201 96 C 204 91 216 93 226 90',
    delay: 0.98,
    duration: 0.24,
    strokeWidth: 4.0,
  },
  {
    id: 'i-stroke',
    d: 'M 226 90 C 232 82 237 73 240 67 C 240 80 241 94 244 102 C 247 107 255 100 264 90',
    delay: 1.18,
    duration: 0.2,
    strokeWidth: 4.0,
  },
  {
    id: 's2-stroke',
    d: 'M 264 90 C 271 78 278 70 281 66 C 288 76 297 88 290 100 C 284 107 273 103 277 96 C 280 91 292 93 304 90',
    delay: 1.35,
    duration: 0.24,
    strokeWidth: 4.0,
  },
  {
    id: 'a-stroke',
    d: 'M 304 90 C 314 76 326 67 336 68 C 322 67 310 82 314 98 C 318 108 334 102 341 72 C 341 86 342 96 346 102 C 352 108 372 98 398 85',
    delay: 1.56,
    duration: 0.38,
    strokeWidth: 4.1,
  },
  {
    id: 'i-dot',
    d: 'M 241 47 L 243 45',
    delay: 1.9,
    duration: 0.1,
    strokeWidth: 5.5,
    isAccent: true,
  },
  {
    id: 'swash-underline',
    d: 'M 54 126 C 148 117 264 114 384 119',
    delay: 1.96,
    duration: 0.42,
    strokeWidth: 3.2,
    isAccent: true,
  },
];

/**
 * Animated cursive SVG ink signature component writing "Mosisa" stroke by stroke
 * when the portfolio link opens.
 */
export function MosisaSignature({
  className = 'w-[300px] sm:w-[420px] h-auto',
  color = '#86efac',
  accentColor = '#00e755',
  duration = 1,
}: MosisaSignatureProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 436 152"
      fill="none"
      role="img"
      aria-label="Handwritten signature of Mosisa"
      className={className}
    >
      <defs>
        <filter id="signature-ink-glow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="3.5"
            floodColor={accentColor}
            floodOpacity="0.45"
          />
        </filter>
      </defs>

      <g filter="url(#signature-ink-glow)">
        {SIGNATURE_STROKES.map((stroke) => (
          <motion.path
            key={stroke.id}
            d={stroke.d}
            stroke={stroke.isAccent ? accentColor : color}
            strokeWidth={stroke.strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={
              prefersReducedMotion
                ? { pathLength: 1, opacity: 1 }
                : { pathLength: 0, opacity: 0 }
            }
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: {
                duration: prefersReducedMotion ? 0 : stroke.duration * duration,
                delay: prefersReducedMotion ? 0 : stroke.delay * duration,
                ease: [0.32, 0.04, 0.24, 1],
              },
              opacity: {
                duration: 0.08,
                delay: prefersReducedMotion ? 0 : stroke.delay * duration,
              },
            }}
          />
        ))}
      </g>
    </svg>
  );
}
