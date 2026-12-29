// Purpose: Global MindInventory / Framer-style Scroll Motion Graphics controller.
//          1) GPU-only scroll progress hairline
//          2) Unmistakable staggered scroll-rise reveals for sections, headings,
//             cards, articles, FAQ items, and buttons across EVERY page (including Home & About)
//          3) Subtle route entrance choreography on <main>
//          4) Pointer-tracked cursor spotlight (--mx/--my) on interactive cards
//          5) Subtle magnetic pull on primary CTA buttons
//          6) Continuous scroll-linked parallax drift on hero frames & showcase images
// Key dependencies: React, react-router-dom (useLocation), styles/motion.css.

import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const REVEAL_SELECTOR = [
  '.home-section-head',
  '.home-problem-card',
  '.home-service-card',
  '.home-model-card',
  '.home-stack-card',
  '.home-industry-card',
  '.home-case-card',
  '.home-process-card',
  '.home-testimonial-card',
  '.home-insight-card',
  '.home-faq details',
  '.home-cta',
  '.rz-proof-grid > div',
  '.rz-value-card',
  '.rz-step',
  '.sv-card',
  '.sd-offering-card',
  '.ind-card',
  '.pf-card',
  '.prj-card',
  '.cs-card',
  '.tm-card',
  '.cr-benefit-card',
  '.cr-role-card',
  '.bl-featured',
  '.bl-card',
  '.bl-article-section',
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
  '.home-model-card',
  '.home-process-card',
  '.home-testimonial-card',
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
  '.rz-btn-primary',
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
    void mainEl.offsetWidth;
    mainEl.classList.add('mi-route-enter');

    const cleanup = window.setTimeout(() => {
      mainEl.classList.remove('mi-route-enter');
    }, 640);

    return () => window.clearTimeout(cleanup);
  }, [pathname]);

  /* 2. Global top scroll-reading progress bar + smooth scroll-linked parallax */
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

      if (!prefersReduced) {
        if (pathname !== '/' && scrollTop < 1000) {
          const shift = scrollTop * 0.08;
          document.querySelectorAll('.apv-frame, .rz-hero-frame').forEach((el) => {
            el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
          });
          document.querySelectorAll('.phb-root').forEach((el) => {
            el.style.transform = `translate3d(0, ${(shift * 0.65).toFixed(1)}px, 0)`;
          });
        }

        // Scroll-reveal fallback for very fast scrolls (only reveals elements actually scrolled to/past)
        const triggerY = (window.innerHeight || 900) * 0.96;
        document.querySelectorAll('.sn-scroll-pending').forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < triggerY) {
            el.classList.add('sn-scroll-in');
            el.classList.remove('sn-scroll-pending');
          }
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

      const card = e.target.closest(SPOTLIGHT_SELECTOR);
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      }

      const mag = e.target.closest(MAGNETIC_SELECTOR);
      if (mag) {
        const rect = mag.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) / Math.max(1, rect.width / 2);
        const relY = (e.clientY - (rect.top + rect.height / 2)) / Math.max(1, rect.height / 2);
        const pullX = Math.max(-7, Math.min(7, relX * 6));
        const pullY = Math.max(-5, Math.min(5, relY * 4.5));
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

  /* 4. Unmistakable staggered scroll-rise across EVERY page (Home, About & all subpages) */
  useEffect(() => {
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
      { threshold: 0.01, rootMargin: '0px 0px -16px 0px' }
    );

    const registerNodes = () => {
      const nodes = document.querySelectorAll(REVEAL_SELECTOR);
      const viewportBottom = window.innerHeight || 900;

      nodes.forEach((el, idx) => {
        if (observed.has(el)) return;
        observed.add(el);

        // Keep elements already visible above/inside the fold crisp on load
        const rect = el.getBoundingClientRect();
        if (rect.top < viewportBottom * 0.92) {
          el.classList.add('sn-scroll-in');
          return;
        }

        const siblingIndex = el.parentElement
          ? Math.max(0, Array.prototype.indexOf.call(el.parentElement.children, el))
          : idx;
        const stagger = Math.min((siblingIndex % 6) * 80, 400);
        el.style.setProperty('--sn-reveal-delay', `${stagger}ms`);
        el.classList.add('sn-scroll-pending');
        observer.observe(el);
      });
    };

    const initialTimer = window.setTimeout(registerNodes, 80);

    let mutRaf = null;
    const mutationObserver = new MutationObserver(() => {
      if (mutRaf !== null) return;
      mutRaf = requestAnimationFrame(() => {
        mutRaf = null;
        // Dynamically re-inserted items (e.g. search/category filters) should appear immediately
        document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
          if (!observed.has(el)) {
            observed.add(el);
            el.classList.add('sn-scroll-in');
          }
        });
      });
    });

    const mainEl = document.querySelector('main');
    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      window.clearTimeout(initialTimer);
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
