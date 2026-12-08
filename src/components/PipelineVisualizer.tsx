import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  ChevronRight,
  Database,
  LineChart,
  Play,
  Pause,
  Server,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { HERO_DATA, PIPELINE_STAGES } from '../data/portfolioData';
import type { PipelineStage } from '../types/portfolio';

const STAGE_ICONS: Record<PipelineStage['id'], typeof Server> = {
  'source-systems': Server,
  etl: ArrowLeftRight,
  pyspark: Zap,
  'data-quality': ShieldCheck,
  'data-warehouse': Database,
  analytics: LineChart,
};

export function PipelineVisualizer() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(3); // Default highlight on Data Quality / OpenMetadata
  const [autoCycle, setAutoCycle] = useState(false);

  useEffect(() => {
    if (!autoCycle || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [autoCycle, prefersReducedMotion]);

  const activeStage = PIPELINE_STAGES[activeIndex];

  return (
    <div className="bg-surface-container-low border border-outline rounded-lg overflow-hidden">
      {/* Console Header */}
      <div className="bg-surface-container border-b border-outline px-gutter-md py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
          <span className="font-mono text-label-sm text-on-surface truncate">
            {HERO_DATA.consoleFile}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAutoCycle((prev) => !prev)}
            aria-label={autoCycle ? 'Pause pipeline walkthrough' : 'Auto-step pipeline stages'}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface border border-outline font-mono text-label-sm text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {autoCycle ? (
              <>
                <Pause className="w-3 h-3 text-primary" aria-hidden="true" />
                <span className="text-primary">LIVE</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" aria-hidden="true" />
                <span>STEP</span>
              </>
            )}
          </button>
          <span className="font-mono text-label-sm text-primary px-2 py-0.5 rounded bg-primary-container tabular-nums">
            6 STAGES<span className="hidden sm:inline"> · INTERACTIVE</span>
          </span>
        </div>
      </div>

      {/* Pipeline Flow Topology */}
      <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-label-sm text-on-surface-variant">
            PIPELINE TOPOLOGY
          </span>
          <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
            <span className="sm:hidden">TAP STAGE</span>
            <span className="hidden sm:inline">CLICK STAGE TO INSPECT</span>
          </span>
        </div>

        {/* 6-Stage Interactive Pipeline Grid */}
        <div
          role="tablist"
          aria-label="Data engineering pipeline stages"
          className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm"
        >
          {PIPELINE_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[stage.id];
            const isActive = idx === activeIndex;

            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setAutoCycle(false);
                  setActiveIndex(idx);
                }}
                className={`group relative rounded p-2.5 text-left border transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'bg-primary-container border-primary'
                    : 'bg-surface-container border-outline hover:border-primary/50'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      {stage.step}
                    </span>
                  </div>

                  {idx < PIPELINE_STAGES.length - 1 && (
                    <ArrowRight
                      className={`w-3 h-3 shrink-0 ${
                        isActive ? 'text-primary' : 'text-on-surface-variant/60'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <span
                  className={`font-mono text-label-sm block truncate ${
                    isActive ? 'text-on-primary-container font-medium' : 'text-on-surface'
                  }`}
                >
                  {stage.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Flow Breadcrumb Strip */}
        <div className="flex flex-wrap items-center gap-1 px-2.5 py-1.5 rounded bg-surface border border-outline font-mono text-[11px] text-on-surface-variant overflow-hidden">
          {PIPELINE_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <span key={stage.id} className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setAutoCycle(false);
                    setActiveIndex(idx);
                  }}
                  className={`transition-colors duration-state-change ${
                    isActive ? 'text-primary font-medium' : 'hover:text-on-surface'
                  }`}
                >
                  {stage.shortLabel}
                </button>
                {idx < PIPELINE_STAGES.length - 1 && (
                  <ChevronRight className="w-3 h-3 text-outline" aria-hidden="true" />
                )}
              </span>
            );
          })}
        </div>

        {/* Active Stage Inspector Panel */}
        <div
          role="tabpanel"
          aria-label={`${activeStage.label} stage details`}
          className="bg-surface border border-outline rounded p-3.5 flex flex-col gap-2.5"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-label-sm text-primary uppercase">
                  {activeStage.step} · {activeStage.layer}
                </span>
                <span className="font-mono text-[11px] text-on-surface-variant">
                  {activeStage.codeLang}
                </span>
              </div>

              <p className="text-body-sm text-on-surface-variant leading-relaxed">
                {activeStage.summary}
              </p>

              {/* Stage Code Preview */}
              <div className="bg-surface-container-low border border-outline rounded px-3 py-2 font-mono text-[12px] leading-relaxed overflow-x-auto">
                <div className="text-[11px] text-on-surface-variant mb-1 flex items-center justify-between">
                  <span>{activeStage.codeTitle}</span>
                  <span className="text-primary">verified</span>
                </div>
                <pre className="text-on-surface whitespace-pre-wrap break-words">
                  {activeStage.codeSnippet.join('\n')}
                  <span
                    className="inline-block w-1.5 h-3.5 bg-primary align-middle ml-1 terminal-cursor"
                    aria-hidden="true"
                  />
                </pre>
              </div>

              {/* Stage Tools */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {activeStage.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2 py-0.5 rounded-full bg-surface-container border border-outline font-mono text-[11px] text-on-surface-variant"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Telemetry */}
        <div className="grid grid-cols-2 gap-gutter-sm">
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
  );
}
