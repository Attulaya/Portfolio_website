import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-surface/90 backdrop-blur-md border-b border-outline">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded focus:bg-primary focus:text-on-primary focus:font-label focus:text-label-lg focus:font-medium"
      >
        Skip to main content
      </a>

      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md min-w-0">
          <a
            href="#home"
            className="font-headline text-title-md text-on-surface tracking-tight hover:text-primary transition-colors duration-state-change shrink-0"
          >
            <span>{PERSONAL_INFO.brand}</span>
          </a>

          <span
            role="status"
            className="hidden sm:inline-flex items-center gap-gutter-sm px-3 py-1 rounded-full bg-surface-container border border-outline text-on-surface-variant font-mono truncate"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" aria-hidden="true" />
            <span className="text-label-sm truncate">{PERSONAL_INFO.statusText}</span>
          </span>
        </div>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`text-label-lg transition-colors duration-state-change border-b-2 py-1 ${
                  isActive
                    ? 'text-on-surface border-primary'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface hover:border-primary/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label font-medium hover:bg-secondary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="text-label-lg">Let&apos;s Connect</span>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container border border-outline text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="lg:hidden bg-surface-container-low border-t border-outline px-gutter-md py-gutter-md overflow-hidden"
          >
            <div className="flex flex-col gap-gutter-sm">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2 rounded text-label-lg transition-colors duration-state-change ${
                      isActive
                        ? 'bg-surface-container text-primary font-medium'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-gutter-xs inline-flex items-center justify-center px-4 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg font-medium hover:bg-secondary transition-colors duration-state-change"
              >
                Let&apos;s Connect
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
