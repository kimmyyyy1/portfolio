import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AboutContactSection } from './components/AboutContactSection';
import { EcosystemSection } from './components/EcosystemSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import type { ProjectItem } from './data/portfolio';

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

export function App() {
  const [isDark, setIsDark] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const handleToggleTheme = () => {
    const next = !isDark;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setIsDark(next);
      return;
    }

    const doc = document as ViewTransitionDocument;
    if (typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(() => {
        flushSync(() => {
          setIsDark(next);
        });
        document.documentElement.classList.toggle('dark', next);
      });
      return;
    }

    const root = document.documentElement;
    root.classList.add('theme-transitioning');
    setIsDark(next);
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    transitionTimerRef.current = window.setTimeout(() => {
      root.classList.remove('theme-transitioning');
      transitionTimerRef.current = null;
    }, 380);
  };

  return (
    <div className="relative isolate min-h-screen bg-[#F7F5F0] text-[#0D0D0D] dark:bg-[#0D0D0D] dark:text-[#F5F2EB]">
      {/* Crisp Solid Editorial Canvas with Subtle Paper Grain */}
      <div
        aria-hidden="true"
        className="no-print bg-silk-noise pointer-events-none fixed inset-0 -z-10"
      />

      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <main className="no-print">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />
        <EcosystemSection />
        <SkillsSection />
        <AboutContactSection onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}

export default App;
