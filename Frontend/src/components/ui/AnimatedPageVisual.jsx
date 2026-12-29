// Purpose: Shared About-page-inspired animated hero image stage with floating GPU frame,
//          gentle Ken Burns image motion, ambient glow, and two orbiting UI micro-cards.
// Key dependencies: React, AnimatedPageVisual.css, global tokens.css & motion.css.

import React from 'react';
import './AnimatedPageVisual.css';

export default function AnimatedPageVisual({
  src,
  alt,
  variant = 'light',
  topCard = null,
  bottomCard = null,
  aspect = '4 / 3',
  priority = true,
}) {
  return (
    <div className={`apv-stage apv-${variant}`}>
      <div className="apv-glow" aria-hidden="true" />

      <div className="apv-frame">
        <img
          src={src}
          alt={alt}
          style={{ aspectRatio: aspect }}
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
        <div className="apv-frame-sheen" aria-hidden="true" />
      </div>
    </div>
  );
}
