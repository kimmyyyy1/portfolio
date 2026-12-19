import { useState } from 'react';
import { ArrowLeftRight, GitBranch, KeyRound, Webhook } from 'lucide-react';
import { ECOSYSTEM_NODES, type EcosystemNode } from '../data/portfolio';
import { Parallax } from './Parallax';
import { Reveal } from './Reveal';

export function EcosystemSection() {
  const [selectedId, setSelectedId] = useState<EcosystemNode['id']>('intranet');

  const activeNode =
    ECOSYSTEM_NODES.find((node) => node.id === selectedId) ?? ECOSYSTEM_NODES[0];

  return (
    <section
      id="ecosystem"
      className="border-t border-[#0D0D0D]/15 py-16 sm:py-24 dark:border-[#F5F2EB]/15"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Parallax offset={-8}>
            <div className="flex flex-col justify-between gap-4 border-b border-[#0D0D0D]/15 pb-8 md:flex-row md:items-end dark:border-[#F5F2EB]/15">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C84B31] dark:text-[#E07A5F]">
                  02 / Systems Architecture
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#0D0D0D] sm:text-5xl dark:text-[#F5F2EB]">
                  Connected{' '}
                  <span className="font-serif-editorial font-normal italic">
                    Ecosystem
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5A5752] sm:text-base dark:text-[#9A958E]">
                  The four National Academy of Sports platforms operate as a unified
                  suite through hardened REST sync endpoints and Google Workspace SSO.
                  Select any node to inspect its contract.
                </p>
              </div>
            </div>
          </Parallax>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-10 border border-[#0D0D0D]/15 dark:border-[#F5F2EB]/15">
            {/* Hairline 4-Column Node Selector */}
            <div className="grid grid-cols-1 divide-y divide-[#0D0D0D]/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-[#F5F2EB]/15">
              {ECOSYSTEM_NODES.map((node) => {
                const isSelected = node.id === selectedId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    aria-pressed={isSelected}
                    className={`flex flex-col justify-between p-5 text-left transition duration-200 sm:p-6 ${
                      isSelected
                        ? 'bg-[#EFECE4] dark:bg-[#181818]'
                        : 'bg-transparent hover:bg-[#EFECE4]/50 dark:hover:bg-[#141414]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5A5752] dark:text-[#9A958E]">
                          {node.badge}
                        </span>
                        <span
                          className={`h-2 w-2 shrink-0 transition ${
                            isSelected
                              ? 'bg-[#C84B31] dark:bg-[#E07A5F]'
                              : 'bg-[#0D0D0D]/15 dark:bg-[#F5F2EB]/20'
                          }`}
                        />
                      </div>
                      <h3 className="mt-2.5 font-display text-base font-bold tracking-tight text-[#0D0D0D] dark:text-[#F5F2EB]">
                        {node.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-[#5A5752] dark:text-[#9A958E]">
                        {node.subtitle}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-[#5A5752] dark:text-[#9A958E]">
                        {node.description}
                      </p>
                    </div>

                    <div className="mt-5 w-full border-t border-[#0D0D0D]/10 pt-3 dark:border-[#F5F2EB]/10">
                      <p className="flex items-center gap-1.5 font-mono text-[11px] text-[#0D0D0D] dark:text-[#E5E1D8]">
                        <GitBranch className="h-3 w-3 shrink-0 text-[#C84B31] dark:text-[#E07A5F]" />
                        <span className="truncate">{node.connectsTo.join(' · ')}</span>
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Clean Architectural Spec Ledger */}
            <div
              key={activeNode.id}
              className="animate-panel-swap grid gap-6 border-t border-[#0D0D0D]/15 bg-[#EFECE4]/60 p-5 sm:grid-cols-3 sm:p-6 dark:border-[#F5F2EB]/15 dark:bg-[#141414]"
            >
              <div className="flex min-w-0 items-start gap-3">
                <Webhook className="mt-0.5 h-4 w-4 shrink-0 text-[#C84B31] dark:text-[#E07A5F]" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5A5752] dark:text-[#9A958E]">
                    Sync Interface · {activeNode.title}
                  </p>
                  <p className="mt-1 break-words font-mono text-xs font-medium text-[#0D0D0D] dark:text-[#F5F2EB]">
                    {activeNode.syncContract}
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 items-start gap-3">
                <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-[#0D0D0D] dark:text-[#F5F2EB]" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5A5752] dark:text-[#9A958E]">
                    Auth &amp; Governance
                  </p>
                  <p className="mt-1 break-words text-xs font-medium text-[#0D0D0D] dark:text-[#F5F2EB]">
                    {activeNode.authProtocol}
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 items-start gap-3">
                <ArrowLeftRight className="mt-0.5 h-4 w-4 shrink-0 text-[#5A5752] dark:text-[#9A958E]" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5A5752] dark:text-[#9A958E]">
                    Data Flow
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A5752] dark:text-[#9A958E]">
                    {activeNode.dataFlow}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
