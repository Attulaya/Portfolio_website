import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Briefcase, Code2, FileText, Linkedin } from 'lucide-react';
import { CREDIBILITY_STATS, HERO_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { PipelineVisualizer } from './PipelineVisualizer';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const enterProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, ease: [0.2, 0, 0, 1] as const },
      };

  return (
    <section id="home" className="relative bg-tech-grid border-b border-outline">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin pt-10 pb-12 md:pt-16 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Column: Professional Identity, Narrative & CTAs */}
          <motion.div {...enterProps} className="lg:col-span-6 flex flex-col gap-gutter-md md:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-sm text-primary uppercase tracking-wider">
                {HERO_DATA.eyebrow}
              </span>

              <div className="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full bg-surface-container border border-outline text-body-sm text-on-surface">
                <Briefcase className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                <span className="font-medium">{HERO_DATA.roleBadge}</span>
              </div>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-[52px] md:leading-[58px] md:tracking-[-1.25px] font-bold text-on-surface text-balance">
              {HERO_DATA.headlinePrefix}{' '}
              <span className="text-primary">{HERO_DATA.headlineHighlight}</span>
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {HERO_DATA.bio}
            </p>

            {/* Primary & Professional Profile CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-gutter-xs">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label font-medium hover:bg-secondary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="text-label-lg">Explore My Work</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-surface-container border border-outline text-on-surface font-label font-medium hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span className="text-label-lg">Resume</span>
              </button>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-surface-container border border-outline text-on-surface font-label font-medium hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span className="text-label-lg">GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-surface-container border border-outline text-on-surface font-label font-medium hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span className="text-label-lg">LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive 6-Stage Data Engineering Visualization */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.35, delay: 0.06, ease: [0.2, 0, 0, 1] as const },
                })}
            className="lg:col-span-6"
          >
            <PipelineVisualizer />
          </motion.div>
        </div>

        {/* Horizontal Credibility Strip */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-outline grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {CREDIBILITY_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span
                className={`font-headline text-headline-md tabular-nums ${
                  stat.accent ? 'text-primary' : 'text-on-surface'
                }`}
              >
                {stat.value}
              </span>
              <span className="text-body-sm text-on-surface-variant">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
