import { useEffect } from 'react';
import { Github, Mail, MapPin, Printer, X } from 'lucide-react';
import { PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Printable Resume / CV"
      className="print-only-container animate-modal-backdrop overscroll-none fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="print-sheet animate-modal-panel overscroll-contain relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-xl border border-[#0D0D0D]/15 bg-white p-5 text-[#0D0D0D] shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-neutral-500">
            ATS-Friendly Resume Preview
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-[#0D0D0D] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition active:scale-[0.98] hover:bg-[#C84B31]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex h-8 w-8 items-center justify-center border border-neutral-300 text-neutral-600 transition active:scale-95 hover:border-[#0D0D0D] hover:text-[#0D0D0D]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Header with Minimal Studio Portrait */}
        <header className="flex flex-col-reverse items-start justify-between gap-4 border-b-2 border-[#0D0D0D] pb-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0D0D0D] sm:text-3xl">
              {PROFILE.name}
            </h2>
            <p className="mt-0.5 text-sm font-semibold text-[#C84B31] sm:text-base">
              {PROFILE.role}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-neutral-600">
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <Github className="h-3.5 w-3.5" />
                github.com/kimmyyyy1
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {PROFILE.location}
              </span>
              {PROFILE.phone && <span>{PROFILE.phone}</span>}
              {PROFILE.linkedinUrl && <span>{PROFILE.linkedinUrl}</span>}
            </div>
          </div>

          <img
            src={PROFILE.avatarUrl}
            alt={PROFILE.name}
            className="h-16 w-16 shrink-0 rounded-lg border border-neutral-300 object-cover object-top sm:h-18 sm:w-18"
          />
        </header>

        {/* Summary */}
        <section className="mt-5">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#0D0D0D]">
            Professional Summary
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-neutral-700">
            {PROFILE.resumeSummary}
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mt-5">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#0D0D0D]">
            Technical Skills
          </h3>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.id} className="text-xs leading-relaxed text-neutral-700">
                <span className="font-semibold text-[#0D0D0D]">{group.title}: </span>
                <span>{group.items.map((item) => item.name).join(', ')}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Production Projects */}
        <section className="mt-5">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#0D0D0D]">
            Client Systems &amp; Project Experience
          </h3>
          <div className="mt-2.5 space-y-4">
            {PROJECTS.map((project) => (
              <div key={project.id} className="border-l-2 border-[#C84B31] pl-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-sm font-bold text-[#0D0D0D]">
                    {project.title}
                  </h4>
                  <span className="font-mono text-[11px] text-neutral-500">
                    {project.liveUrl
                      ? project.liveUrl.replace(/^https?:\/\//, '')
                      : project.repoLabel
                        ? `Pending Deployment · ${project.repoLabel}`
                        : project.statusBadge ?? 'Capstone Build'}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-[#C84B31]">
                  {project.client.replace(' (Client)', '')} · {project.role} ·{' '}
                  {project.techStack.slice(0, 5).join(' · ')}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-700">
                  {project.overview}
                </p>
                <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-xs text-neutral-700">
                  {project.architectureHighlights.slice(0, 2).map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-5 border-t border-neutral-200 pt-4">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#0D0D0D]">
            Education &amp; Capstone
          </h3>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-xs font-semibold text-[#0D0D0D]">
              {PROFILE.education.school}
            </p>
            <p className="font-mono text-[11px] text-neutral-500">
              Capstone: {PROFILE.education.capstone}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
