import { SKILL_GROUPS } from '../data/portfolio';
import { Parallax } from './Parallax';
import { Reveal } from './Reveal';
import { TechLogo } from './TechLogo';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-[#0D0D0D]/15 py-16 sm:py-24 dark:border-[#F5F2EB]/15"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Parallax offset={-8}>
            <div className="border-b border-[#0D0D0D]/15 pb-8 dark:border-[#F5F2EB]/15">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C84B31] dark:text-[#E07A5F]">
                03 / Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#0D0D0D] sm:text-5xl dark:text-[#F5F2EB]">
                Technical{' '}
                <span className="font-serif-editorial font-normal italic">
                  Stack
                </span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5A5752] sm:text-base dark:text-[#9A958E]">
                Frameworks, databases, reporting engines, and security architectures
                proven across six shipped systems.
              </p>
            </div>
          </Parallax>
        </Reveal>

        {/* Swiss Typographic 2-Column Ledger */}
        <div className="mt-10 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.id} delayMs={idx * 60} className="min-w-0">
              <div>
                <div className="flex items-baseline justify-between gap-2 border-b border-[#0D0D0D]/15 pb-3 dark:border-[#F5F2EB]/15">
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#0D0D0D] sm:text-xl dark:text-[#F5F2EB]">
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5A5752] dark:text-[#9A958E]">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="font-serif-editorial text-2xl text-[#C84B31] dark:text-[#E07A5F]">
                    0{idx + 1}
                  </span>
                </div>

                <ul className="divide-y divide-[#0D0D0D]/10 dark:divide-[#F5F2EB]/10">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#0D0D0D]/12 bg-[#EFECE4]/70 dark:border-[#F5F2EB]/12 dark:bg-[#161616]">
                          <TechLogo name={skill.name} className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-semibold text-[#0D0D0D] dark:text-[#F5F2EB]">
                          {skill.name}
                        </span>
                      </div>
                      <span className="pl-10 font-mono text-[11px] text-[#5A5752] sm:pl-0 dark:text-[#9A958E]">
                        {skill.context}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
