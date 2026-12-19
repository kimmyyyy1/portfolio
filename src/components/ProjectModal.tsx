import { useEffect } from 'react';
import {
  ArrowUpRight,
  FolderGit2,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreview';
import { TechLogo } from './TechLogo';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="no-print animate-modal-backdrop overscroll-none fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel overscroll-contain relative max-h-[88dvh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#0D0D0D]/15 bg-[#F7F5F0] p-5 shadow-2xl sm:p-8 dark:border-[#F5F2EB]/15 dark:bg-[#121212]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center border border-[#0D0D0D]/15 bg-[#EFECE4] text-[#0D0D0D] transition active:scale-95 hover:border-[#0D0D0D] sm:right-6 sm:top-6 dark:border-[#F5F2EB]/15 dark:bg-[#1C1C1C] dark:text-[#F5F2EB] dark:hover:border-[#F5F2EB]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#C84B31] dark:text-[#E07A5F]">
            {project.indexLabel} · {project.client} · {project.role}
          </p>
          <h3
            id="project-modal-title"
            className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-[#0D0D0D] sm:text-3xl dark:text-[#F5F2EB]"
          >
            {project.title}
          </h3>
        </div>

        <div className="mt-6">
          <ProjectPreview
            title={project.title}
            screenshotUrl={project.screenshotUrl}
            domainLabel={project.previewDomain}
            liveUrl={project.liveUrl}
            statusBadge={project.statusBadge}
            imagePosition={project.imagePosition}
            variant="modal"
          />
        </div>

        {/* Metrics Strip */}
        <div className="mt-6 grid grid-cols-1 divide-y divide-[#0D0D0D]/12 border-y border-[#0D0D0D]/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-[#F5F2EB]/12 dark:border-[#F5F2EB]/12">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="py-3 sm:px-4 sm:first:pl-0 sm:last:pr-0">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#5A5752] dark:text-[#9A958E]">
                {metric.label}
              </p>
              <p className="mt-0.5 font-display text-sm font-bold text-[#0D0D0D] dark:text-[#F5F2EB]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        {/* Overview & Problem */}
        <div className="mt-6 space-y-5">
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5752] dark:text-[#9A958E]">
              Overview
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#0D0D0D] dark:text-[#E5E1D8]">
              {project.overview}
            </p>
          </div>

          <div className="border-l-2 border-[#C84B31] bg-[#EFECE4]/70 p-4 dark:border-[#E07A5F] dark:bg-[#1A1A1A]">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C84B31] dark:text-[#E07A5F]">
              Problem Solved
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[#0D0D0D] dark:text-[#E5E1D8]">
              {project.problemSolved}
            </p>
          </div>
        </div>

        {/* Architecture Highlights */}
        <div className="mt-6">
          <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5752] dark:text-[#9A958E]">
            Architecture &amp; Engineering Highlights
          </h4>
          <ul className="mt-2.5 space-y-2">
            {project.architectureHighlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0D0D0D] dark:text-[#E5E1D8]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C84B31] dark:bg-[#E07A5F]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Verified Modules */}
        <div className="mt-6">
          <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5752] dark:text-[#9A958E]">
            Modules &amp; Capabilities Built
          </h4>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {project.verifiedModules.map((mod) => (
              <div
                key={mod}
                className="border border-[#0D0D0D]/10 bg-[#EFECE4]/60 px-3.5 py-2 text-xs font-medium text-[#0D0D0D] dark:border-[#F5F2EB]/10 dark:bg-[#1A1A1A] dark:text-[#E5E1D8]"
              >
                {mod}
              </div>
            ))}
          </div>
        </div>

        {/* Full Tech Stack */}
        <div className="mt-6">
          <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5752] dark:text-[#9A958E]">
            Complete Tech Stack
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 border border-[#0D0D0D]/12 bg-[#EFECE4]/70 px-3 py-1 font-mono text-xs text-[#0D0D0D] dark:border-[#F5F2EB]/12 dark:bg-[#1A1A1A] dark:text-[#F5F2EB]"
              >
                <TechLogo name={tech} className="h-3.5 w-3.5 shrink-0" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#0D0D0D]/12 pt-5 dark:border-[#F5F2EB]/12">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#0D0D0D] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#F7F5F0] transition active:scale-[0.98] hover:bg-[#C84B31] dark:bg-[#F5F2EB] dark:text-[#0D0D0D] dark:hover:bg-[#E07A5F]"
              >
                Visit Live Site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#0D0D0D]/20 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0D0D0D] transition active:scale-[0.98] hover:border-[#0D0D0D] dark:border-[#F5F2EB]/20 dark:text-[#F5F2EB] dark:hover:border-[#F5F2EB]"
              >
                <FolderGit2 className="h-3.5 w-3.5" />
                GitHub Repo
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#5A5752] transition hover:text-[#0D0D0D] dark:text-[#9A958E] dark:hover:text-[#F5F2EB]"
          >
            Close [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
