import { useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useScrollProgress } from '../hooks/useParallax';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'Systems', href: '#ecosystem' },
  { label: 'Stack', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ isDark, onToggleTheme, onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);
  useScrollProgress(progressRef);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#0D0D0D]/12 bg-[#F7F5F0]/92 backdrop-blur-md dark:border-[#F5F2EB]/12 dark:bg-[#0D0D0D]/92">
      {/* Whisper-Thin Warm Editorial Scroll Progress Line */}
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
        className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-[#C84B31] will-change-transform dark:bg-[#E07A5F]"
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Masthead Brand */}
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2.5 text-[#0D0D0D] dark:text-[#F5F2EB]"
        >
          <img
            src={PROFILE.avatarUrl}
            alt={PROFILE.name}
            className="h-8 w-8 shrink-0 rounded-md border border-[#0D0D0D]/15 object-cover object-top transition duration-300 group-hover:scale-105 dark:border-[#F5F2EB]/20"
          />
          <span className="truncate font-mono text-xs font-semibold uppercase tracking-[0.16em]">
            {PROFILE.name}
          </span>
        </a>

        {/* Clean Center Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5A5752] transition hover:text-[#C84B31] dark:text-[#9A958E] dark:hover:text-[#E07A5F]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#0D0D0D]/15 text-[#0D0D0D] transition active:scale-95 hover:border-[#0D0D0D] dark:border-[#F5F2EB]/15 dark:text-[#F5F2EB] dark:hover:border-[#F5F2EB]"
          >
            <span className="relative h-4 w-4">
              <Sun
                className={`absolute inset-0 m-auto h-3.5 w-3.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isDark
                    ? 'rotate-0 scale-100 opacity-100'
                    : 'rotate-90 scale-50 opacity-0'
                }`}
              />
              <Moon
                className={`absolute inset-0 m-auto h-3.5 w-3.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isDark
                    ? '-rotate-90 scale-50 opacity-0'
                    : 'rotate-0 scale-100 opacity-100'
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 bg-[#0D0D0D] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F7F5F0] transition active:scale-[0.98] hover:bg-[#C84B31] sm:inline-flex dark:bg-[#F5F2EB] dark:text-[#0D0D0D] dark:hover:bg-[#E07A5F] dark:hover:text-[#0D0D0D]"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#0D0D0D]/15 text-[#0D0D0D] transition active:scale-95 md:hidden dark:border-[#F5F2EB]/15 dark:text-[#F5F2EB]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Hairline Mobile Drawer */}
      {mobileOpen && (
        <div className="animate-drawer-in border-t border-[#0D0D0D]/12 bg-[#F7F5F0] px-4 py-4 md:hidden dark:border-[#F5F2EB]/12 dark:bg-[#0D0D0D]">
          <div className="flex flex-col divide-y divide-[#0D0D0D]/10 dark:divide-[#F5F2EB]/10">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0D0D0D] transition hover:text-[#C84B31] dark:text-[#F5F2EB] dark:hover:text-[#E07A5F]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 bg-[#0D0D0D] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F5F0] dark:bg-[#F5F2EB] dark:text-[#0D0D0D]"
            >
              Open Resume / CV
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
