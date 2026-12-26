import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="no-print border-t border-[#0D0D0D]/15 bg-[#F7F5F0] py-8 dark:border-[#F5F2EB]/15 dark:bg-[#0D0D0D]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#5A5752] dark:text-[#9A958E]">
          © {new Date().getFullYear()} {PROFILE.name} · Built with React &amp; TypeScript
        </p>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#5A5752] transition hover:text-[#C84B31] dark:text-[#9A958E] dark:hover:text-[#E07A5F]"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          {PROFILE.linkedinUrl && (
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#5A5752] transition hover:text-[#C84B31] dark:text-[#9A958E] dark:hover:text-[#E07A5F]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          )}
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#5A5752] transition hover:text-[#C84B31] dark:text-[#9A958E] dark:hover:text-[#E07A5F]"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 border border-[#0D0D0D]/20 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D0D0D] transition hover:border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-[#F7F5F0] dark:border-[#F5F2EB]/20 dark:text-[#F5F2EB] dark:hover:bg-[#F5F2EB] dark:hover:text-[#0D0D0D]"
          >
            <ArrowUp className="h-3 w-3" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
