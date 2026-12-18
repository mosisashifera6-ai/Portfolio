import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MosisaSignature } from './MosisaSignature';

interface WelcomeIntroProps {
  onComplete?: () => void;
}

export function WelcomeIntro({ onComplete }: WelcomeIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [show, setShow] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setShow(false);
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setShow(false);
    }, 2850);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        setShow(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          key="welcome-curtain"
          initial={{ y: '0%', opacity: 1 }}
          exit={{
            y: '-100%',
            opacity: 0.98,
            transition: { duration: 0.62, ease: [0.76, 0, 0.24, 1] },
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Welcome signature intro"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#101612] text-[#f0fdf4] px-6"
        >
          {/* Clean Architectural Grid Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 48%, rgba(0, 231, 85, 0.1) 0%, rgba(16, 22, 18, 0.96) 56%), linear-gradient(rgba(134, 239, 172, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(134, 239, 172, 0.055) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 72px 72px, 72px 72px',
            }}
          />

          {/* Centered Handwritten "Mosisa" Signature Reveal */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.26em] text-[#86efac]/80 mb-3"
            >
              Portfolio of
            </motion.p>

            <MosisaSignature
              className="w-[290px] sm:w-[440px] h-auto"
              color="#86efac"
              accentColor="#00e755"
              duration={1}
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 1.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-[#c2d6c9] sm:text-sm"
            >
              Mosisa Shifera &middot; Full-Stack Developer
            </motion.p>

            {/* Thin Progress Sweep */}
            <div className="mt-7 h-[2px] w-44 overflow-hidden rounded-full bg-[#86efac]/15 sm:w-52">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[#00e755]"
              />
            </div>

            <motion.button
              type="button"
              onClick={() => setShow(false)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.7 }}
              className="mt-8 inline-flex items-center gap-2 rounded-[4px] border border-[#86efac]/30 bg-[#16221b] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#86efac] hover:border-[#00e755] hover:text-[#00e755] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e755]"
            >
              <span>Enter</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
