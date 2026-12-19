import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  FolderGit2,
} from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { Parallax } from './Parallax';
import { ProjectPreview } from './ProjectPreview';
import { Reveal } from './Reveal';
import { TechLogo } from './TechLogo';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Laravel & PHP',
  'Mobile & PWA',
  'Analytics & APIs',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(activeCategory));
  }, [activeCategory]);

  const countsByCategory = useMemo(() => {
    const map: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      'Laravel & PHP': 0,
      'Mobile & PWA': 0,
      'Analytics & APIs': 0,
    };
    for (const p of PROJECTS) {
      for (const c of p.categories) {
        map[c] += 1;
      }
    }
    return map;
  }, []);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <Reveal>
        <Parallax offset={-8}>
          <div className="flex flex-col justify-between gap-6 border-b border-[#0D0D0D]/15 pb-8 md:flex-row md:items-end dark:border-[#F5F2EB]/15">
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C84B31] dark:text-[#E07A5F]">
                01 / Selected Works
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#0D0D0D] sm:text-5xl dark:text-[#F5F2EB]">
                Client &amp;{' '}
                <span className="font-serif-editorial font-normal italic">
                  Civic-Tech
                </span>{' '}
                Systems
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5A5752] sm:text-base dark:text-[#9A958E]">
                Production platforms engineered for the{' '}
                <strong className="font-semibold text-[#0D0D0D] dark:text-[#F5F2EB]">
                  National Academy of Sports (NAS)
                </strong>
                ,{' '}
                <strong className="font-semibold text-[#0D0D0D] dark:text-[#F5F2EB]">
                  PilaFree
                </strong>
                , and our{' '}
                <strong className="font-semibold text-[#0D0D0D] dark:text-[#F5F2EB]">
                  Tarlac State University
                </strong>{' '}
                capstone—displayed in full editorial spreads.
              </p>
            </div>

            {/* Clean Underline / Tab Filter Bar */}
            <div
              role="tablist"
              aria-label="Filter projects by capability"
              className="flex w-full flex-wrap gap-2 md:w-auto"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition active:scale-[0.98] ${
                      isActive
                        ? 'border-[#0D0D0D] bg-[#0D0D0D] text-[#F7F5F0] dark:border-[#F5F2EB] dark:bg-[#F5F2EB] dark:text-[#0D0D0D]'
                        : 'border-[#0D0D0D]/15 bg-transparent text-[#5A5752] hover:border-[#0D0D0D] hover:text-[#0D0D0D] dark:border-[#F5F2EB]/15 dark:text-[#9A958E] dark:hover:border-[#F5F2EB] dark:hover:text-[#F5F2EB]'
                    }`}
                  >
                    <span>{category}</span>
                    <span className="opacity-70">[{countsByCategory[category]}]</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Parallax>
      </Reveal>

      {/* Alternating Full-Width Magazine Rows */}
      <div
        key={activeCategory}
        className="animate-panel-swap divide-y divide-[#0D0D0D]/12 dark:divide-[#F5F2EB]/12"
      >
        {filteredProjects.map((project, idx) => {
          const isReversed = idx % 2 === 1;

          return (
            <Reveal key={project.id} delayMs={idx * 50} className="min-w-0">
              <article className="group grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12">
                {/* Large 7-Column Real Screenshot Showcase */}
                <div
                  className={`min-w-0 lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <ProjectPreview
                    title={project.title}
                    screenshotUrl={project.screenshotUrl}
                    domainLabel={project.previewDomain}
                    liveUrl={project.liveUrl}
                    statusBadge={project.statusBadge}
                    imagePosition={project.imagePosition}
                  />
                </div>

                {/* 5-Column Editorial Column */}
                <div
                  className={`min-w-0 lg:col-span-5 ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#0D0D0D]/12 pb-3 dark:border-[#F5F2EB]/12">
                    <span className="font-serif-editorial text-4xl leading-none text-[#C84B31] dark:text-[#E07A5F]">
                      {project.indexLabel}
                    </span>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#5A5752] dark:text-[#9A958E]">
                      {project.timeline}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A5752] dark:text-[#9A958E]">
                    {project.client}
                  </p>

                  <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-[#0D0D0D] sm:text-3xl dark:text-[#F5F2EB]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#5A5752] sm:text-base dark:text-[#9A958E]">
                    {project.tagline}
                  </p>

                  {/* Key Highlights */}
                  <ul className="mt-5 space-y-2 border-t border-[#0D0D0D]/10 pt-4 dark:border-[#F5F2EB]/10">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#0D0D0D] dark:text-[#E5E1D8]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C84B31] dark:bg-[#E07A5F]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Brand Tech Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 border border-[#0D0D0D]/12 bg-[#EFECE4]/70 px-2.5 py-1 font-mono text-[11px] text-[#0D0D0D] dark:border-[#F5F2EB]/12 dark:bg-[#161616] dark:text-[#E5E1D8]"
                      >
                        <TechLogo name={tech} className="h-3 w-3 shrink-0" />
                        <span>{tech}</span>
                      </span>
                    ))}
                    {project.techStack.length > 6 && (
                      <span className="px-2 py-1 font-mono text-[11px] text-[#5A5752] dark:text-[#9A958E]">
                        +{project.techStack.length - 6}
                      </span>
                    )}
                  </div>

                  {/* Editorial Action Links */}
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group/btn inline-flex items-center gap-2 bg-[#0D0D0D] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#F7F5F0] transition active:scale-[0.98] hover:bg-[#C84B31] dark:bg-[#F5F2EB] dark:text-[#0D0D0D] dark:hover:bg-[#E07A5F]"
                    >
                      Read Case Study
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#C84B31] underline-offset-4 transition hover:underline dark:text-[#E07A5F]"
                      >
                        Live Site
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#5A5752] transition hover:text-[#0D0D0D] dark:text-[#9A958E] dark:hover:text-[#F5F2EB]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
