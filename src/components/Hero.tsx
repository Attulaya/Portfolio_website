import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeftRight,
  Code2,
  Database,
  FileText,
  LineChart,
  Server,
  Zap,
} from 'lucide-react';
import { CREDIBILITY_STATS, HERO_DATA, PERSONAL_INFO } from '../data/portfolioData';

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
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin pt-12 pb-12 md:pt-20 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Column: Narrative & CTAs */}
          <motion.div {...enterProps} className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <span className="font-mono text-label-sm text-primary uppercase tracking-wider">
              {HERO_DATA.eyebrow}
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {HERO_DATA.headlinePrefix}{' '}
              <span className="text-primary">{HERO_DATA.headlineHighlight}</span>
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {HERO_DATA.bio}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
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
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-surface-container border border-outline text-on-surface font-label font-medium hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span className="text-label-lg">Download Resume</span>
              </button>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-surface-container border border-outline text-on-surface font-label font-medium hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span className="text-label-lg">GitHub Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Data Engineering Ecosystem Console */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.35, delay: 0.06, ease: [0.2, 0, 0, 1] as const },
                })}
            className="lg:col-span-5"
          >
            <div className="bg-surface-container-low border border-outline rounded-lg overflow-hidden">
              {/* Console Header */}
              <div className="bg-surface-container border-b border-outline px-gutter-md py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                  <span className="font-mono text-label-sm text-on-surface truncate">
                    {HERO_DATA.consoleFile}
                  </span>
                </div>
                <span className="font-mono text-label-sm text-primary px-2 py-0.5 rounded bg-primary-container shrink-0 tabular-nums">
                  {HERO_DATA.consoleStatus}
                </span>
              </div>

              {/* Pipeline Flow Topology */}
              <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-label-sm text-on-surface-variant">
                    PIPELINE TOPOLOGY
                  </span>
                  <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                    BATCH · STREAM
                  </span>
                </div>

                {/* Connected Pipeline Nodes */}
                <div className="flex flex-col gap-gutter-sm">
                  {/* Row 1: Sources -> ETL -> PySpark */}
                  <div className="grid grid-cols-11 items-center gap-1">
                    <div className="col-span-3 bg-surface-container border border-outline rounded p-2 text-center hover:border-primary/40 transition-colors duration-state-change">
                      <Server
                        className="w-4 h-4 text-on-surface-variant mx-auto mb-1"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-label-sm text-on-surface block">Sources</span>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <svg className="w-6 h-3" viewBox="0 0 24 12" fill="none" aria-hidden="true">
                        <line
                          x1="0"
                          y1="6"
                          x2="24"
                          y2="6"
                          stroke="#B6F56A"
                          strokeWidth="1.5"
                          className="pipeline-flow"
                        />
                      </svg>
                    </div>
                    <div className="col-span-3 bg-surface-container border border-outline rounded p-2 text-center hover:border-primary/40 transition-colors duration-state-change">
                      <ArrowLeftRight
                        className="w-4 h-4 text-primary mx-auto mb-1"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-label-sm text-on-surface block">ETL</span>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <svg className="w-6 h-3" viewBox="0 0 24 12" fill="none" aria-hidden="true">
                        <line
                          x1="0"
                          y1="6"
                          x2="24"
                          y2="6"
                          stroke="#B6F56A"
                          strokeWidth="1.5"
                          className="pipeline-flow"
                        />
                      </svg>
                    </div>
                    <div className="col-span-3 bg-primary-container border border-primary rounded p-2 text-center">
                      <Zap className="w-4 h-4 text-primary mx-auto mb-1" aria-hidden="true" />
                      <span className="font-mono text-label-sm text-on-primary-container block">
                        PySpark
                      </span>
                    </div>
                  </div>

                  {/* Connector Down */}
                  <div className="flex justify-end pr-10">
                    <svg className="w-3 h-5" viewBox="0 0 12 20" fill="none" aria-hidden="true">
                      <line
                        x1="6"
                        y1="0"
                        x2="6"
                        y2="20"
                        stroke="#B6F56A"
                        strokeWidth="1.5"
                        className="pipeline-flow"
                      />
                    </svg>
                  </div>

                  {/* Row 2: Analytics & ML <- Warehouse */}
                  <div className="grid grid-cols-11 items-center gap-1">
                    <div className="col-span-5 bg-surface-container border border-outline rounded p-2.5 flex items-center justify-center gap-2 hover:border-primary/40 transition-colors duration-state-change">
                      <LineChart className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                      <span className="font-mono text-label-sm text-on-surface truncate">
                        Analytics &amp; ML
                      </span>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <svg className="w-6 h-3" viewBox="0 0 24 12" fill="none" aria-hidden="true">
                        <line
                          x1="24"
                          y1="6"
                          x2="0"
                          y2="6"
                          stroke="#B6F56A"
                          strokeWidth="1.5"
                          className="pipeline-flow"
                        />
                      </svg>
                    </div>
                    <div className="col-span-5 bg-surface-container border border-outline rounded p-2.5 flex items-center justify-center gap-2 hover:border-primary/40 transition-colors duration-state-change">
                      <Database
                        className="w-4 h-4 text-on-surface-variant shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-label-sm text-on-surface truncate">
                        Warehouse
                      </span>
                    </div>
                  </div>
                </div>

                {/* SQL Query Snippet */}
                <div className="bg-surface border border-outline rounded p-3 font-mono text-mono-sm">
                  <div className="flex items-center justify-between text-on-surface-variant mb-2">
                    <span className="text-label-sm">SQL · GOVERNANCE QUERY</span>
                    <span className="text-label-sm text-primary tabular-nums">18ms</span>
                  </div>
                  <p className="text-on-surface-variant leading-relaxed overflow-x-auto">
                    <span className="text-primary">SELECT</span> asset_id, lineage_status
                    <br />
                    <span className="text-primary">FROM</span> openmetadata.catalog
                    <br />
                    <span className="text-primary">WHERE</span> sla_tier ={' '}
                    <span className="text-on-surface">&apos;production&apos;</span>;
                    <span
                      className="inline-block w-2 h-4 bg-primary align-middle ml-1 terminal-cursor"
                      aria-hidden="true"
                    />
                  </p>
                </div>

                {/* Processing Indicators */}
                <div className="grid grid-cols-2 gap-gutter-sm pt-1">
                  {HERO_DATA.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-surface-container border border-outline rounded p-2.5"
                    >
                      <span className="font-mono text-label-sm text-on-surface-variant block">
                        {metric.label}
                      </span>
                      <span
                        className={`font-headline text-title-md tabular-nums ${
                          metric.highlight ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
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
