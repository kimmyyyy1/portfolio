import { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
} from 'lucide-react';
import { PROFILE, TECH_MARQUEE_ITEMS } from '../data/portfolio';
import { Parallax } from './Parallax';
import { TechLogo } from './TechLogo';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8"
    >
      {/* Editorial Issue Metadata Bar */}
      <div className="animate-hero-in flex flex-wrap items-center justify-between gap-3 border-b border-[#0D0D0D]/15 pb-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5752] dark:border-[#F5F2EB]/15 dark:text-[#9A958E]">
        <span className="inline-flex items-center gap-2 text-[#0D0D0D] dark:text-[#F5F2EB]">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
          </span>
          Available for Full-Time &amp; Freelance
        </span>
        <span className="hidden sm:inline">{PROFILE.location} · GMT+8</span>
        <span>Portfolio · 2026</span>
      </div>

      {/* Magazine Masthead Title + Minimal Studio Portrait */}
      <div className="animate-hero-in delay-75 mt-8 flex flex-col gap-5 sm:mt-10 sm:flex-row sm:items-center sm:gap-7">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#0D0D0D]/15 bg-[#EFECE4] sm:h-24 sm:w-24 dark:border-[#F5F2EB]/20 dark:bg-[#161616]">
          <img
            src={PROFILE.avatarUrl}
            alt={`${PROFILE.name} — ${PROFILE.role}`}
            className="h-full w-full object-cover object-top transition duration-500 hover:scale-105"
          />
        </div>

        <div className="min-w-0">
          <h1 className="font-display text-4xl font-bold tracking-[-0.04em] leading-[0.98] text-[#0D0D0D] sm:text-6xl lg:text-[4.75rem] dark:text-[#F5F2EB]">
            Kim{' '}
            <span className="font-serif-editorial font-normal italic tracking-[-0.02em] text-[#C84B31] dark:text-[#E07A5F]">
              Medrano.
            </span>
          </h1>
          <p className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-[#5A5752] sm:text-3xl lg:text-[2.1rem] dark:text-[#9A958E]">
            {PROFILE.role}.
          </p>
        </div>
      </div>

      {/* Open Hairline 2-Column Editorial Split */}
      <div className="mt-10 grid gap-8 border-t border-[#0D0D0D]/15 pt-8 lg:grid-cols-12 lg:gap-10 dark:border-[#F5F2EB]/15">
        {/* Left: Editorial Lead & Crisp CTAs */}
        <Parallax offset={-8} className="min-w-0 lg:col-span-7">
          <div className="animate-hero-in delay-150">
            <p className="font-display text-lg font-semibold leading-snug tracking-tight text-[#0D0D0D] sm:text-2xl dark:text-[#F5F2EB]">
              {PROFILE.headline}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5A5752] sm:text-base dark:text-[#9A958E]">
              {PROFILE.subheadline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="group/cta inline-flex items-center gap-2 bg-[#0D0D0D] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#F7F5F0] transition active:scale-[0.98] hover:bg-[#C84B31] dark:bg-[#F5F2EB] dark:text-[#0D0D0D] dark:hover:bg-[#E07A5F]"
              >
                Explore Work
                <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover/cta:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 border border-[#0D0D0D]/20 bg-transparent px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0D0D0D] transition active:scale-[0.98] hover:border-[#0D0D0D] hover:bg-[#EFECE4] dark:border-[#F5F2EB]/20 dark:text-[#F5F2EB] dark:hover:border-[#F5F2EB] dark:hover:bg-[#161616]"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume / CV
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#0D0D0D]/20 bg-transparent px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0D0D0D] transition active:scale-[0.98] hover:border-[#0D0D0D] hover:bg-[#EFECE4] dark:border-[#F5F2EB]/20 dark:text-[#F5F2EB] dark:hover:border-[#F5F2EB] dark:hover:bg-[#161616]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 border border-[#0D0D0D]/20 bg-transparent px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0D0D0D] transition active:scale-[0.98] hover:border-[#0D0D0D] hover:bg-[#EFECE4] dark:border-[#F5F2EB]/20 dark:text-[#F5F2EB] dark:hover:border-[#F5F2EB] dark:hover:bg-[#161616]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#C84B31] dark:text-[#E07A5F]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </Parallax>

        {/* Right: Typographic Hairline Stat Ledger */}
        <Parallax offset={10} className="min-w-0 lg:col-span-5">
          <div className="animate-hero-in delay-225 grid grid-cols-3 divide-x divide-[#0D0D0D]/15 border-y border-[#0D0D0D]/15 py-5 dark:divide-[#F5F2EB]/15 dark:border-[#F5F2EB]/15">
            <div className="pr-3 sm:pr-4">
              <p className="font-serif-editorial text-4xl leading-none text-[#0D0D0D] sm:text-5xl dark:text-[#F5F2EB]">
                06
              </p>
              <p className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0D0D0D] dark:text-[#F5F2EB]">
                Shipped
              </p>
              <p className="mt-0.5 text-[11px] text-[#5A5752] dark:text-[#9A958E]">
                4 NAS · PilaFree · TSU
              </p>
            </div>

            <div className="px-3 sm:px-4">
              <p className="font-serif-editorial text-4xl leading-none text-[#C84B31] sm:text-5xl dark:text-[#E07A5F]">
                04
              </p>
              <p className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0D0D0D] dark:text-[#F5F2EB]">
                Live Sites
              </p>
              <p className="mt-0.5 text-[11px] text-[#5A5752] dark:text-[#9A958E]">
                Web · PWA · App
              </p>
            </div>

            <div className="pl-3 sm:pl-4">
              <p className="font-serif-editorial text-3xl leading-none text-[#0D0D0D] sm:text-4xl dark:text-[#F5F2EB]">
                8.3
              </p>
              <p className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0D0D0D] dark:text-[#F5F2EB]">
                PHP Core
              </p>
              <p className="mt-0.5 text-[11px] text-[#5A5752] dark:text-[#9A958E]">
                Laravel 13 · LW 4
              </p>
            </div>
          </div>
        </Parallax>
      </div>

      {/* Full-Width Non-Stop Sliding Tech-Stack Ticker */}
      <div className="animate-hero-in delay-300 mt-10 overflow-hidden border-y border-[#0D0D0D]/15 py-3.5 dark:border-[#F5F2EB]/15">
        <div className="marquee-mask overflow-hidden">
          <div className="animate-marquee flex items-center gap-6">
            {[...TECH_MARQUEE_ITEMS, ...TECH_MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#0D0D0D] dark:text-[#F5F2EB]"
              >
                <TechLogo name={item} className="h-4 w-4 shrink-0" />
                <span>{item}</span>
                <span className="ml-3 text-[#0D0D0D]/25 dark:text-[#F5F2EB]/25">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
