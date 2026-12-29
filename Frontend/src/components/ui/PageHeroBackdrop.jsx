// Purpose: Renders a 100% unique, subtle GPU-only animated background layer behind each
//          Sernite public page hero so no two pages share the same background motif.
// Key dependencies: React, PageHeroBackdrop.css.

import React from 'react';
import './PageHeroBackdrop.css';

export default function PageHeroBackdrop({ variant = 'services', seed = '' }) {
  const hueShift = seed
    ? ((seed.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 26) - 13)
    : 0;

  return (
    <div
      className={`phb-root phb-${variant}`}
      aria-hidden="true"
      style={hueShift ? { filter: `hue-rotate(${hueShift}deg)` } : undefined}
    >
      {variant === 'services' && (
        <>
          <div className="phb-iso-grid" />
          <div className="phb-sweep phb-sweep-a" />
          <div className="phb-sweep phb-sweep-b" />
        </>
      )}

      {variant === 'service-detail' && (
        <>
          <svg className="phb-svg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
            <path className="phb-circuit" d="M-20 120 H220 L290 190 H580 L640 130 H920 L1010 220 H1220" />
            <path className="phb-circuit phb-c2" d="M-20 340 H180 L250 270 H490 L570 350 H830 L900 280 H1220" />
            <path className="phb-circuit phb-c3" d="M-20 490 H310 L390 410 H720 L800 490 H1220" />
            <circle className="phb-node" cx="290" cy="190" r="5" />
            <circle className="phb-node phb-n2" cx="640" cy="130" r="5" />
            <circle className="phb-node phb-n3" cx="570" cy="350" r="6" />
            <circle className="phb-node phb-n2" cx="900" cy="280" r="5" />
          </svg>
        </>
      )}

      {variant === 'industries' && (
        <>
          <svg className="phb-svg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
            <g className="phb-constellation">
              <line x1="120" y1="140" x2="340" y2="90" />
              <line x1="340" y1="90" x2="540" y2="230" />
              <line x1="540" y1="230" x2="780" y2="120" />
              <line x1="780" y1="120" x2="1040" y2="260" />
              <line x1="340" y1="90" x2="260" y2="390" />
              <line x1="260" y1="390" x2="620" y2="470" />
              <line x1="540" y1="230" x2="620" y2="470" />
              <line x1="780" y1="120" x2="880" y2="420" />
              <line x1="620" y1="470" x2="880" y2="420" />
              <line x1="880" y1="420" x2="1040" y2="260" />
            </g>
            <circle className="phb-star" cx="120" cy="140" r="4" />
            <circle className="phb-star phb-n2" cx="340" cy="90" r="5" />
            <circle className="phb-star phb-n3" cx="540" cy="230" r="6" />
            <circle className="phb-star" cx="780" cy="120" r="5" />
            <circle className="phb-star phb-n2" cx="1040" cy="260" r="4" />
            <circle className="phb-star phb-n3" cx="260" cy="390" r="4" />
            <circle className="phb-star" cx="620" cy="470" r="5" />
            <circle className="phb-star phb-n2" cx="880" cy="420" r="4" />
          </svg>
        </>
      )}

      {variant === 'portfolio' && (
        <>
          <div className="phb-prism phb-p1" />
          <div className="phb-prism phb-p2" />
          <div className="phb-prism phb-p3" />
        </>
      )}

      {variant === 'projects' && (
        <>
          <div className="phb-crosshair-grid" />
          <div className="phb-scanline" />
        </>
      )}

      {variant === 'case-studies' && (
        <div className="phb-metric-waves">
          {[32, 48, 40, 62, 54, 78, 66, 86, 72, 92, 60, 74].map((h, idx) => (
            <span
              key={idx}
              style={{ '--phb-h': `${h}%`, '--phb-d': `${idx * 0.18}s` }}
            />
          ))}
        </div>
      )}

      {variant === 'team' && (
        <>
          <div className="phb-ribbon phb-r1" />
          <div className="phb-ribbon phb-r2" />
        </>
      )}

      {variant === 'careers' && (
        <div className="phb-sparks">
          {[8, 18, 29, 41, 52, 64, 76, 88].map((left, idx) => (
            <i
              key={left}
              style={{ '--phb-x': `${left}%`, '--phb-d': `${idx * 0.9}s`, '--phb-s': `${7 + (idx % 4) * 3}px` }}
            />
          ))}
        </div>
      )}

      {variant === 'blog' && (
        <>
          <div className="phb-editorial-lines" />
          <div className="phb-reading-beam" />
        </>
      )}

      {variant === 'testimonials' && (
        <>
          <div className="phb-halo phb-h1" />
          <div className="phb-halo phb-h2" />
          <div className="phb-halo phb-h3" />
        </>
      )}

      {variant === 'faq' && (
        <>
          <div className="phb-dot-field" />
          <div className="phb-dot-glow" />
        </>
      )}

      {variant === 'contact' && (
        <>
          <div className="phb-echo phb-e1" />
          <div className="phb-echo phb-e2" />
          <div className="phb-echo phb-e3" />
        </>
      )}

      {variant === 'quote' && (
        <>
          <div className="phb-draft-grid" />
          <div className="phb-draft-arc" />
        </>
      )}

      {variant === 'signin' && (
        <>
          <div className="phb-hex-grid" />
          <div className="phb-auth-pulse" />
        </>
      )}

      {variant === 'register' && (
        <>
          <div className="phb-chevron-stream">
            <span style={{ '--phb-d': '0s' }} />
            <span style={{ '--phb-d': '1.2s' }} />
            <span style={{ '--phb-d': '2.4s' }} />
            <span style={{ '--phb-d': '3.6s' }} />
          </div>
          <div className="phb-onboard-glow" />
        </>
      )}

      {variant === 'about' && (
        <>
          <div className="phb-about-grid" />
          <div className="phb-about-ring phb-ab-r1" />
          <div className="phb-about-ring phb-ab-r2" />
          <div className="phb-about-sweep" />
        </>
      )}
    </div>
  );
}
