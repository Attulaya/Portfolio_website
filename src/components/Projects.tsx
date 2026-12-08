import { ArrowRight, ArrowUpRight, Code2, FileText, FolderGit2, Star } from 'lucide-react';
import { FEATURED_PROJECTS, PUBLIC_REPOSITORIES } from '../data/portfolioData';
import { MotionBlock } from './MotionSection';

export function Projects() {
  return (
    <section
      id="projects"
      className="py-section-sm md:py-section-lg border-b border-outline bg-surface-container-low"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin">
        <MotionBlock className="mb-gutter-xl">
          <span className="font-mono text-label-sm text-primary uppercase block mb-gutter-sm">
            SELECTED WORK
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Things I&apos;ve Built.
          </h2>
        </MotionBlock>

        {/* Featured Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {FEATURED_PROJECTS.map((project, idx) => (
            <MotionBlock key={project.id} delay={0.05 * idx} className="h-full">
              <article className="h-full bg-surface-container border border-outline rounded-lg overflow-hidden flex flex-col justify-between hover:border-primary hover:-translate-y-0.5 transition-all duration-state-change ease-state-change">
                <div>
                  <div className="relative aspect-video bg-surface border-b border-outline overflow-hidden">
                    <img
                      src={project.image}
                      width={project.imageWidth}
                      height={project.imageHeight}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-gutter-lg flex flex-col gap-gutter-md">
                    <header className="flex flex-col gap-gutter-xs">
                      <span className="font-mono text-label-sm text-primary uppercase">
                        {project.category}
                      </span>
                      <h3 className="font-headline text-headline-md text-on-surface">
                        {project.title}
                      </h3>
                    </header>

                    <p className="text-body-md text-on-surface-variant">{project.description}</p>

                    {/* Architecture Flow */}
                    <div className="bg-surface border border-outline rounded-md p-3 flex flex-col gap-2">
                      <span className="font-mono text-[11px] text-on-surface-variant uppercase">
                        ARCHITECTURE
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-on-surface">
                        {project.architecture.map((step, sIdx) => (
                          <span key={step} className="inline-flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded bg-surface-container border border-outline">
                              {step}
                            </span>
                            {sIdx < project.architecture.length - 1 && (
                              <ArrowRight
                                className="w-3 h-3 text-primary shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Outcomes / Achievements */}
                    <div className="bg-surface-container-low border border-outline rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-mono text-label-sm text-on-surface-variant">
                        {project.outcomesHeading}
                      </span>
                      <ul className="flex flex-col gap-1 text-body-sm text-on-surface">
                        {project.outcomes.map((segments, oIdx) => (
                          <li key={oIdx} className="tabular-nums">
                            •{' '}
                            {segments.map((seg, sIdx) =>
                              seg.highlight ? (
                                <span key={sIdx} className="text-primary font-medium">
                                  {seg.text}
                                </span>
                              ) : (
                                <span key={sIdx}>{seg.text}</span>
                              ),
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-gutter-xs">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full bg-surface border border-outline font-mono text-label-sm text-on-surface-variant"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <footer className="px-gutter-lg py-gutter-md border-t border-outline flex items-center justify-between">
                  <a
                    href={project.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change"
                  >
                    {project.ctaIcon === 'paper' ? (
                      <FileText className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Code2 className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{project.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </footer>
              </article>
            </MotionBlock>
          ))}
        </div>

        {/* Verified Public GitHub Repositories */}
        <MotionBlock delay={0.08} className="mt-gutter-xl pt-gutter-xl border-t border-outline">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm mb-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <FolderGit2 className="w-5 h-5 text-primary" aria-hidden="true" />
              <h3 className="font-headline text-title-lg text-on-surface">
                Public GitHub Repositories
              </h3>
            </div>
            <a
              href="https://github.com/Attulaya?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-label-sm text-primary hover:underline"
            >
              <span>ALL REPOSITORIES ON GITHUB</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md">
            {PUBLIC_REPOSITORIES.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-surface-container border border-outline rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm hover:border-primary/60 transition-colors duration-state-change"
              >
                <div className="flex items-start justify-between gap-gutter-sm">
                  <span className="font-mono text-title-md text-on-surface group-hover:text-primary transition-colors duration-state-change break-all">
                    {repo.name}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-on-surface-variant group-hover:text-primary shrink-0 mt-0.5 transition-colors duration-state-change"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-body-sm text-on-surface-variant">{repo.description}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-surface border border-outline font-mono text-label-sm text-on-surface-variant">
                    {repo.language}
                  </span>
                  {typeof repo.stars === 'number' && repo.stars > 0 && (
                    <span className="inline-flex items-center gap-1 font-mono text-label-sm text-primary tabular-nums">
                      <Star className="w-3.5 h-3.5" aria-hidden="true" />
                      {repo.stars}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </MotionBlock>
      </div>
    </section>
  );
}
