import { lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { About } from './components/About';
import { ScrollProgress } from './components/ScrollProgress';
import { WelcomeIntro } from './components/WelcomeIntro';
import { useTheme } from './hooks/useTheme';

const Skills = lazy(() =>
  import('./components/Skills').then((m) => ({ default: m.Skills }))
);
const Projects = lazy(() =>
  import('./components/Projects').then((m) => ({ default: m.Projects }))
);
const Journey = lazy(() =>
  import('./components/Journey').then((m) => ({ default: m.Journey }))
);
const Services = lazy(() =>
  import('./components/Services').then((m) => ({ default: m.Services }))
);
const Contact = lazy(() =>
  import('./components/Contact').then((m) => ({ default: m.Contact }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);

const MARQUEE_TOPICS = [
  'Full-Stack Web Development',
  'Frontend Engineering',
  'Backend Systems',
  'Database Architecture',
  'UI/UX Craft',
  'Digital Marketing',
];

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <WelcomeIntro />
      <div className="min-h-screen bg-[#eefcf3] text-[#16301f] dark:bg-[#101612] dark:text-[#f0fdf4]">
        <ScrollProgress />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[4px] focus:bg-[#00e755] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-black"
        >
          Skip to main content
        </a>

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content">
          <Hero theme={theme} />
          <MarqueeRibbon items={MARQUEE_TOPICS} />
          <About />
          <Suspense fallback={<div className="py-16" aria-hidden="true" />}>
            <Skills />
            <Projects />
            <Journey />
            <Services />
            <Contact />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
