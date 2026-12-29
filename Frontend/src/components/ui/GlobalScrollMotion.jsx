// Purpose: Global scroll-reading progress hairline + GPU-only IntersectionObserver scroll-reveal
//          that smoothly lifts sections and cards upward as the user scrolls ANY page in Sernite.
// Key dependencies: React, react-router-dom (useLocation), styles/motion.css.

import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const SKIP_ROUTES = new Set(['/', '/about']);

const REVEAL_SELECTOR = [
  'main section:not(:first-of-type)',
  'main article',
  '.sv-card',
  '.sd-offering-card',
  '.ind-card',
  '.pf-card',
  '.prj-card',
  '.cs-card',
  '.tm-card',
  '.cr-benefit-card',
  '.cr-role-card',
  '.bl-card',
  '.tst-card',
  '.faq-item',
  '.ud-stat-card',
  '.ud-kpi-card',
  '.ud-action-card',
  '.ud-step-card',
  '.adm-kpi-card',
  '.adm-stat-card',
].join(', ');

export default function GlobalScrollMotion() {
  const { pathname } = useLocation();
  const barRef = useRef(null);

  /* Global top scroll-reading progress bar */
  useEffect(() => {
    // Home page already renders its own progress hairline; avoid duplicating it visually.
    if (pathname === '/') return undefined;

    let rafId = null;
    const update = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  /* Global IntersectionObserver scroll-rise across all non-Home/About pages */
  useEffect(() => {
    if (SKIP_ROUTES.has(pathname)) return undefined;
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const observed = new WeakSet();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('sn-scroll-in');
            entry.target.classList.remove('sn-scroll-pending');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    const registerNodes = () => {
      const nodes = document.querySelectorAll(REVEAL_SELECTOR);
      const viewportBottom = window.innerHeight || 900;

      nodes.forEach((el, idx) => {
        if (observed.has(el)) return;
        observed.add(el);

        // Do not hide elements already visible above/within the initial fold
        const rect = el.getBoundingClientRect();
        if (rect.top < viewportBottom * 0.96) {
          el.classList.add('sn-scroll-in');
          return;
        }

        const stagger = Math.min((idx % 4) * 55, 165);
        el.style.setProperty('--sn-reveal-delay', `${stagger}ms`);
        el.classList.add('sn-scroll-pending');
        observer.observe(el);
      });
    };

    // Wait a tick for route render & scroll-to-top to settle
    const initialTimer = window.setTimeout(registerNodes, 60);

    // Watch for async-fetched lists (projects, blogs, testimonials, careers, dashboard cards)
    let mutRaf = null;
    const mutationObserver = new MutationObserver(() => {
      if (mutRaf !== null) return;
      mutRaf = requestAnimationFrame(() => {
        mutRaf = null;
        registerNodes();
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // Safety net: ensure nothing ever stays hidden if a layout is unusual
    const safetyTimer = window.setTimeout(() => {
      document.querySelectorAll('.sn-scroll-pending').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.15) {
          el.classList.add('sn-scroll-in');
          el.classList.remove('sn-scroll-pending');
        }
      });
    }, 900);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearTimeout(safetyTimer);
      if (mutRaf !== null) cancelAnimationFrame(mutRaf);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  if (pathname === '/') return null;

  return (
    <div className="sn-global-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
}
