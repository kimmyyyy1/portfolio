import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';

interface AboutContactSectionProps {
  onOpenResume: () => void;
}

export function AboutContactSection({ onOpenResume }: AboutContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleInquirySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${name ? `From ${name}` : 'Job / Project Opportunity'}`
    );
    const body = encodeURIComponent(
      `Hi Kim,\n\n${message || 'I saw your portfolio and would like to connect regarding an opportunity.'}\n\n---\nSender: ${name || 'Recruiter / Hiring Manager'}\nReply-to: ${senderEmail || 'Not provided'}`
    );
    setSubmittedNotice(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    window.setTimeout(() => setSubmittedNotice(false), 4000);
  };

  return (
    <section
      id="contact"
      className="border-t border-[#0D0D0D]/15 py-16 sm:py-24 dark:border-[#F5F2EB]/15"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Bio & Principles */}
          <Reveal className="min-w-0 lg:col-span-6">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C84B31] dark:text-[#E07A5F]">
                04 / About &amp; Contact
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#0D0D0D] sm:text-5xl dark:text-[#F5F2EB]">
                Let&apos;s build something{' '}
                <span className="font-serif-editorial font-normal italic text-[#C84B31] dark:text-[#E07A5F]">
                  that ships.
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5A5752] sm:text-base dark:text-[#9A958E]">
                I take institutional and public-service requirements—from admissions
                and HR/DTR to executive KPIs, materials ticketing, and clinic queues—from
                database schema to secure production deployment.
              </p>

              <div className="mt-8 divide-y divide-[#0D0D0D]/12 border-y border-[#0D0D0D]/12 dark:divide-[#F5F2EB]/12 dark:border-[#F5F2EB]/12">
                {PROFILE.engineeringPrinciples.map((principle, idx) => (
                  <div key={principle.title} className="flex gap-4 py-4">
                    <span className="font-serif-editorial text-xl text-[#C84B31] dark:text-[#E07A5F]">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-bold text-[#0D0D0D] dark:text-[#F5F2EB]">
                        {principle.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#5A5752] dark:text-[#9A958E]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#0D0D0D] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#F7F5F0] transition active:scale-[0.98] hover:bg-[#C84B31] sm:w-auto dark:bg-[#F5F2EB] dark:text-[#0D0D0D] dark:hover:bg-[#E07A5F]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Open Printable Resume
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 border border-[#0D0D0D]/20 px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0D0D0D] transition active:scale-[0.98] hover:border-[#0D0D0D] dark:border-[#F5F2EB]/20 dark:text-[#F5F2EB] dark:hover:border-[#F5F2EB]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C84B31] dark:text-[#E07A5F]" />
                      <span>Copied Email!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#5A5752] transition hover:text-[#0D0D0D] dark:text-[#9A958E] dark:hover:text-[#F5F2EB]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {PROFILE.linkedinUrl && (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#5A5752] transition hover:text-[#0D0D0D] dark:text-[#9A958E] dark:hover:text-[#F5F2EB]"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Minimalist Underlined Editorial Inquiry Form */}
          <Reveal className="min-w-0 lg:col-span-6" delayMs={80}>
            <div className="border border-[#0D0D0D]/15 bg-[#EFECE4]/55 p-6 sm:p-8 dark:border-[#F5F2EB]/15 dark:bg-[#141414]">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5A5752] dark:text-[#9A958E]">
                Direct Inquiry
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#0D0D0D] dark:text-[#F5F2EB]">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-[#5A5752] dark:text-[#9A958E]">
                Hiring for a Full-Stack Laravel, PHP, or Web/Mobile Developer role?
                Drop a quick note below.
              </p>

              <form onSubmit={handleInquirySubmit} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5A5752] dark:text-[#9A958E]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Hiring Manager"
                      className="mt-1 w-full border-b border-[#0D0D0D]/25 bg-transparent py-2.5 text-sm text-[#0D0D0D] outline-none transition placeholder:text-[#5A5752]/60 focus:border-[#C84B31] dark:border-[#F5F2EB]/25 dark:text-[#F5F2EB] dark:placeholder:text-[#9A958E]/60 dark:focus:border-[#E07A5F]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5A5752] dark:text-[#9A958E]"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="hr@company.com"
                      className="mt-1 w-full border-b border-[#0D0D0D]/25 bg-transparent py-2.5 text-sm text-[#0D0D0D] outline-none transition placeholder:text-[#5A5752]/60 focus:border-[#C84B31] dark:border-[#F5F2EB]/25 dark:text-[#F5F2EB] dark:placeholder:text-[#9A958E]/60 dark:focus:border-[#E07A5F]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5A5752] dark:text-[#9A958E]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, interview schedule, or project requirements..."
                    className="mt-1 w-full border-b border-[#0D0D0D]/25 bg-transparent py-2.5 text-sm text-[#0D0D0D] outline-none transition placeholder:text-[#5A5752]/60 focus:border-[#C84B31] dark:border-[#F5F2EB]/25 dark:text-[#F5F2EB] dark:placeholder:text-[#9A958E]/60 dark:focus:border-[#E07A5F]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#0D0D0D] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#F7F5F0] transition active:scale-[0.98] hover:bg-[#C84B31] sm:w-auto dark:bg-[#F5F2EB] dark:text-[#0D0D0D] dark:hover:bg-[#E07A5F]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send via Email Client
                  </button>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#5A5752] transition hover:text-[#0D0D0D] dark:text-[#9A958E] dark:hover:text-[#F5F2EB]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Direct mailto
                  </a>
                </div>

                {submittedNotice && (
                  <p className="border-l-2 border-[#C84B31] bg-[#F7F5F0] px-3.5 py-2 font-mono text-xs text-[#0D0D0D] dark:border-[#E07A5F] dark:bg-[#0D0D0D] dark:text-[#F5F2EB]">
                    Opening your default email app addressed to {PROFILE.email}...
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
