import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Mail, X } from 'lucide-react';
import { useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-surface/80 backdrop-blur-sm flex items-center justify-center p-gutter-md"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="bg-surface-container border border-outline rounded-lg max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between border-b border-outline pb-gutter-sm">
              <h3 id="resume-modal-title" className="font-headline text-title-lg text-on-surface">
                {PERSONAL_INFO.name} — Resume
              </h3>
              <button
                type="button"
                aria-label="Close resume preview"
                onClick={onClose}
                className="w-8 h-8 rounded bg-surface border border-outline text-on-surface-variant hover:text-primary hover:border-primary flex items-center justify-center transition-colors duration-state-change"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-body-sm text-on-surface-variant">
              {PERSONAL_INFO.role} at {PERSONAL_INFO.organization} ({PERSONAL_INFO.location}). B.E. in
              Information Science &amp; Engineering (9.13 CGPA, 2025). Core stack: Python, PySpark,
              SQL, OpenMetadata, BigQuery, Apache Airflow, CatBoost, and TensorFlow.
            </p>

            <div className="bg-surface-container-low border border-outline rounded-md p-gutter-md flex flex-col gap-1.5 text-body-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono text-label-sm text-on-surface-variant">FILE</span>
                <span className="font-mono text-label-sm text-on-surface">
                  {PERSONAL_INFO.resumeFileName}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-label-sm text-on-surface-variant">HIGHLIGHTS</span>
                <span className="font-mono text-label-sm text-primary">
                  7,000+ Assets · -15% Churn · 99.5% AUC
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-sm">
              <a
                href="#experience"
                onClick={onClose}
                className="px-4 py-2 rounded bg-surface border border-outline text-label-lg text-on-surface hover:border-primary transition-colors duration-state-change"
              >
                View Full Experience
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Resume%20Inquiry%20%E2%80%94%20Attulaya%20Singh`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-surface border border-outline text-label-lg text-on-surface hover:border-primary transition-colors duration-state-change"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={PERSONAL_INFO.resumePdfPath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary text-label-lg font-medium hover:bg-secondary transition-colors duration-state-change"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
