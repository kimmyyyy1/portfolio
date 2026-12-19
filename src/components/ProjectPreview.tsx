import { useRef, useState } from 'react';
import { ExternalLink, Globe, Monitor } from 'lucide-react';
import { useViewportParallax } from '../hooks/useParallax';

interface ProjectPreviewProps {
  title: string;
  screenshotUrl: string;
  domainLabel: string;
  liveUrl?: string;
  statusBadge?: string;
  imagePosition?: string;
  variant?: 'card' | 'modal';
}

export function ProjectPreview({
  title,
  screenshotUrl,
  domainLabel,
  liveUrl,
  statusBadge,
  imagePosition,
  variant = 'card',
}: ProjectPreviewProps) {
  const [imgError, setImgError] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const parallaxImgRef = useRef<HTMLDivElement | null>(null);

  useViewportParallax(parallaxImgRef, {
    offset: 16,
    scale: 1.08,
    anchorRef: frameRef,
    disabled: variant === 'modal',
  });

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-lg border border-[#0D0D0D]/15 bg-white shadow-[0_14px_36px_rgba(13,13,13,0.07)] dark:border-[#F5F2EB]/15 dark:bg-[#141414] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
      {/* Crisp Editorial Chrome Bar */}
      <div className="flex min-w-0 items-center justify-between gap-2 border-b border-[#0D0D0D]/10 bg-[#EFECE4] px-3 py-2 sm:px-4 sm:py-2.5 dark:border-[#F5F2EB]/10 dark:bg-[#1C1C1C]">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FF5F56] sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-[#FFBD2E] sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-[#27C93F] sm:h-2.5 sm:w-2.5" />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 border border-[#0D0D0D]/10 bg-[#F7F5F0] px-2.5 py-0.5 font-mono text-[10px] text-[#5A5752] sm:flex-initial sm:max-w-[65%] sm:px-3 dark:border-[#F5F2EB]/10 dark:bg-[#111111] dark:text-[#9A958E]">
          {liveUrl ? (
            <Globe className="h-2.5 w-2.5 shrink-0 text-[#C84B31] dark:text-[#E07A5F]" />
          ) : (
            <Monitor className="h-2.5 w-2.5 shrink-0 text-amber-600 dark:text-amber-400" />
          )}
          <span className="truncate">
            {liveUrl ? liveUrl.replace(/^https?:\/\//, '') : domainLabel}
          </span>
        </div>

        {liveUrl ? (
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Open live site for ${title}`}
            className="inline-flex shrink-0 items-center gap-1 border border-[#0D0D0D]/15 bg-[#F7F5F0] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0D0D0D] transition hover:border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-[#F7F5F0] sm:px-2.5 dark:border-[#F5F2EB]/15 dark:bg-[#111111] dark:text-[#F5F2EB] dark:hover:bg-[#F5F2EB] dark:hover:text-[#0D0D0D]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live
            <ExternalLink className="h-2.5 w-2.5" />
          </a>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1 border border-amber-600/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-800 sm:px-2.5 dark:text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            {statusBadge || 'Pre-Deploy'}
          </span>
        )}
      </div>

      {/* Real Application Screenshot with Internal Framed Scroll Parallax */}
      <div
        ref={frameRef}
        className={`relative w-full overflow-hidden bg-white dark:bg-[#0D0D0D] ${
          variant === 'modal' ? 'aspect-[16/9]' : 'aspect-[16/10]'
        }`}
      >
        {!imgError ? (
          <div ref={parallaxImgRef} className="h-full w-full will-change-transform">
            <img
              src={screenshotUrl}
              alt={`${title} live interface screenshot`}
              loading="lazy"
              onError={() => setImgError(true)}
              className={`h-full w-full object-cover ${
                imagePosition || 'object-top'
              } transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]`}
            />
          </div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#5A5752]">
            <Monitor className="h-7 w-7" />
            <span className="font-mono text-xs">{domainLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
}
