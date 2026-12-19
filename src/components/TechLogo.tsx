import {
  siAlpinedotjs,
  siAndroid,
  siBootstrap,
  siCapacitor,
  siChartdotjs,
  siCpanel,
  siDocker,
  siDotnet,
  siGit,
  siGithub,
  siGoogle,
  siHtml5,
  siLaravel,
  siLivewire,
  siMysql,
  siPhp,
  siPwa,
  siReact,
  siRender,
  siTailwindcss,
  siTypescript,
  siUnity,
  siVercel,
  siVite,
  type SimpleIcon,
} from 'simple-icons';
import {
  AudioWaveform,
  Clock,
  Code2,
  FileSpreadsheet,
  FileText,
  KeyRound,
  MessageSquareCode,
  ShieldCheck,
  Sparkles,
  Webhook,
} from 'lucide-react';

interface TechLogoProps {
  name: string;
  className?: string;
}

interface BrandRule {
  match: RegExp;
  icon: SimpleIcon;
  monochromeAdaptive?: boolean;
}

const BRAND_RULES: BrandRule[] = [
  { match: /laravel/i, icon: siLaravel },
  { match: /\bphp\b/i, icon: siPhp },
  { match: /livewire/i, icon: siLivewire },
  { match: /tailwind/i, icon: siTailwindcss },
  { match: /alpine/i, icon: siAlpinedotjs },
  { match: /bootstrap/i, icon: siBootstrap },
  { match: /capacitor/i, icon: siCapacitor },
  { match: /unity/i, icon: siUnity, monochromeAdaptive: true },
  { match: /\bc#|\.net|csharp/i, icon: siDotnet },
  { match: /mysql|eloquent/i, icon: siMysql },
  { match: /\breact\b/i, icon: siReact },
  { match: /typescript/i, icon: siTypescript },
  { match: /\bvite\b/i, icon: siVite },
  { match: /chart\.js|kpi/i, icon: siChartdotjs },
  { match: /cpanel/i, icon: siCpanel },
  { match: /docker/i, icon: siDocker },
  { match: /render/i, icon: siRender, monochromeAdaptive: true },
  { match: /vercel/i, icon: siVercel, monochromeAdaptive: true },
  { match: /google/i, icon: siGoogle },
  { match: /github/i, icon: siGithub, monochromeAdaptive: true },
  { match: /\bgit\b/i, icon: siGit },
  { match: /\bpwa\b|service worker/i, icon: siPwa },
  { match: /android/i, icon: siAndroid },
  { match: /html-to-image|html5/i, icon: siHtml5 },
];

export function TechLogo({ name, className = 'h-3.5 w-3.5' }: TechLogoProps) {
  for (const rule of BRAND_RULES) {
    if (rule.match.test(name)) {
      if (rule.monochromeAdaptive) {
        return (
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="currentColor"
            className={`${className} text-[#111111] dark:text-[#F5F5F7]`}
          >
            <path d={rule.icon.path} />
          </svg>
        );
      }
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill={`#${rule.icon.hex}`}
          className={className}
        >
          <path d={rule.icon.path} />
        </svg>
      );
    }
  }

  // Domain-specific fallbacks for items without a Simple Icon
  if (/blade/i.test(name)) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill={`#${siLaravel.hex}`}
        className={className}
      >
        <path d={siLaravel.path} />
      </svg>
    );
  }
  if (/spatie.*permission|rbac/i.test(name)) {
    return <ShieldCheck aria-hidden="true" className={`${className} text-violet-600 dark:text-violet-400`} />;
  }
  if (/spatie|media|export/i.test(name)) {
    return <ShieldCheck aria-hidden="true" className={`${className} text-indigo-600 dark:text-indigo-400`} />;
  }
  if (/dompdf|pdf/i.test(name)) {
    return <FileText aria-hidden="true" className={`${className} text-rose-600 dark:text-rose-400`} />;
  }
  if (/excel|spreadsheet/i.test(name)) {
    return <FileSpreadsheet aria-hidden="true" className={`${className} text-emerald-600 dark:text-emerald-400`} />;
  }
  if (/speech/i.test(name)) {
    return <AudioWaveform aria-hidden="true" className={`${className} text-sky-600 dark:text-sky-400`} />;
  }
  if (/sms|semaphore|twilio/i.test(name)) {
    return <MessageSquareCode aria-hidden="true" className={`${className} text-emerald-600 dark:text-emerald-400`} />;
  }
  if (/rest|sync|api/i.test(name)) {
    return <Webhook aria-hidden="true" className={`${className} text-[#0066CC] dark:text-[#2997FF]`} />;
  }
  if (/otp|sso|session/i.test(name)) {
    return <KeyRound aria-hidden="true" className={`${className} text-amber-600 dark:text-amber-400`} />;
  }
  if (/ai chat/i.test(name)) {
    return <Sparkles aria-hidden="true" className={`${className} text-blue-600 dark:text-blue-400`} />;
  }
  if (/cron/i.test(name)) {
    return <Clock aria-hidden="true" className={`${className} text-slate-600 dark:text-slate-300`} />;
  }

  return <Code2 aria-hidden="true" className={`${className} text-[#6E6E73] dark:text-[#A1A1AA]`} />;
}
