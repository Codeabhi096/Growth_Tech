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

      {topCard && (
        <div className="apv-orbit apv-orbit-top" aria-hidden="true">
          {topCard.icon === 'bars' ? (
            <span className="apv-bars">
              <i /><i /><i /><i />
            </span>
          ) : (
            <span className={`apv-badge-icon ${topCard.pulse ? 'is-pulse' : ''}`}>
              {topCard.icon || '✓'}
            </span>
          )}
          <div>
            <strong>{topCard.title}</strong>
            {topCard.subtitle && <small>{topCard.subtitle}</small>}
          </div>
        </div>
      )}

      {bottomCard && (
        <div className="apv-orbit apv-orbit-bottom" aria-hidden="true">
          {bottomCard.icon === 'bars' ? (
            <span className="apv-bars">
              <i /><i /><i /><i />
            </span>
          ) : (
            <span className={`apv-badge-icon ${bottomCard.pulse ? 'is-pulse' : ''}`}>
              {bottomCard.icon || '●'}
            </span>
          )}
          <div>
            <strong>{bottomCard.title}</strong>
            {bottomCard.subtitle && <small>{bottomCard.subtitle}</small>}
          </div>
        </div>
      )}
    </div>
  );
}
