// Purpose: Global MindInventory-style motion controller:
//          1) GPU-only scroll progress hairline
//          2) Staggered IntersectionObserver scroll-rise reveals across routes
//          3) Subtle route entrance choreography on <main>
//          4) Pointer-tracked cursor spotlight (--mx/--my) on interactive cards
//          5) Subtle magnetic pull on primary CTA buttons
//          6) Scroll-linked parallax drift on subpage hero frames/orbits
//          Strictly animations only — zero layout, copy, or color changes.
// Key dependencies: React, react-router-dom (useLocation), styles/motion.css.

import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const SKIP_REVEAL_ROUTES = new Set(['/', '/about']);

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

const SPOTLIGHT_SELECTOR = [
  '.home-service-card',
  '.home-case-card',
  '.home-insight-card',
  '.home-industry-card',
  '.home-problem-card',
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
].join(', ');

const MAGNETIC_SELECTOR = [
  '.home-btn-primary',
  '.site-header-cta',
  '.site-footer-cta',
  '.btn',
].join(', ');

export default function GlobalScrollMotion() {
  const { pathname } = useLocation();
  const barRef = useRef(null);

  /* 1. Subtle route entrance animation on <main> */
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const mainEl = document.querySelector('main');
    if (!mainEl) return undefined;

    mainEl.classList.remove('mi-route-enter');
    // Force reflow so switching routes replays the entrance animation smoothly
    void mainEl.offsetWidth;
    mainEl.classList.add('mi-route-enter');

    const cleanup = window.setTimeout(() => {
      mainEl.classList.remove('mi-route-enter');
    }, 620);

    return () => window.clearTimeout(cleanup);
  }, [pathname]);

  /* 2. Global top scroll-reading progress bar + subpage hero parallax */
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = null;
    const update = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(Math.max(scrollTop / maxScroll, 0), 1);

      if (pathname !== '/' && barRef.current) {
        barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (!prefersReduced && pathname !== '/' && scrollTop < 900) {
        const shift = scrollTop * 0.055;
        document.querySelectorAll('.apv-frame').forEach((el) => {
          el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        });
        document.querySelectorAll('.phb-root').forEach((el) => {
          el.style.transform = `translate3d(0, ${(shift * 0.65).toFixed(1)}px, 0)`;
        });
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

  /* 3. Pointer-tracked card spotlight sheen & magnetic primary CTAs */
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    let activeCard = null;
    let activeMag = null;
    let moveRaf = null;
    let lastEvent = null;

    const resetMagnetic = (el) => {
      if (!el) return;
      el.classList.remove('mi-magnetic');
      el.style.removeProperty('--mag-x');
      el.style.removeProperty('--mag-y');
    };

    const processMove = () => {
      moveRaf = null;
      const e = lastEvent;
      if (!e || !(e.target instanceof Element)) return;

      // Card spotlight coordinate tracking
      const card = e.target.closest(SPOTLIGHT_SELECTOR);
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
        activeCard = card;
      } else if (activeCard) {
        activeCard = null;
      }

      // Subtle magnetic pull on primary CTAs (±6px max)
      const mag = e.target.closest(MAGNETIC_SELECTOR);
      if (mag) {
        const rect = mag.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) / Math.max(1, rect.width / 2);
        const relY = (e.clientY - (rect.top + rect.height / 2)) / Math.max(1, rect.height / 2);
        const pullX = Math.max(-6, Math.min(6, relX * 5.5));
        const pullY = Math.max(-4, Math.min(4, relY * 4));
        if (activeMag && activeMag !== mag) resetMagnetic(activeMag);
        mag.classList.add('mi-magnetic');
        mag.style.setProperty('--mag-x', `${pullX.toFixed(1)}px`);
        mag.style.setProperty('--mag-y', `${pullY.toFixed(1)}px`);
        activeMag = mag;
      } else if (activeMag) {
        resetMagnetic(activeMag);
        activeMag = null;
      }
    };

    const onPointerMove = (e) => {
      lastEvent = e;
      if (moveRaf === null) {
        moveRaf = requestAnimationFrame(processMove);
      }
    };

    const onPointerLeave = () => {
      if (activeMag) {
        resetMagnetic(activeMag);
        activeMag = null;
      }
      activeCard = null;
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      if (moveRaf !== null) cancelAnimationFrame(moveRaf);
      if (activeMag) resetMagnetic(activeMag);
    };
  }, [pathname]);

  /* 4. Global IntersectionObserver scroll-rise across all non-Home/About pages */
  useEffect(() => {
    if (SKIP_REVEAL_ROUTES.has(pathname)) return undefined;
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

        const siblingIndex = el.parentElement
          ? Math.max(0, Array.prototype.indexOf.call(el.parentElement.children, el))
          : idx;
        const stagger = Math.min((siblingIndex % 6) * 65, 325);
        el.style.setProperty('--sn-reveal-delay', `${stagger}ms`);
        el.classList.add('sn-scroll-pending');
        observer.observe(el);
      });
    };

    const initialTimer = window.setTimeout(registerNodes, 60);

    let mutRaf = null;
    const mutationObserver = new MutationObserver(() => {
      if (mutRaf !== null) return;
      mutRaf = requestAnimationFrame(() => {
        mutRaf = null;
        registerNodes();
      });
    });

    const mainEl = document.querySelector('main');
    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true });
    }

    const safetyTimer = window.setTimeout(() => {
      document.querySelectorAll('.sn-scroll-pending').forEach((el) => {
        el.classList.add('sn-scroll-in');
        el.classList.remove('sn-scroll-pending');
      });
    }, 1100);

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
