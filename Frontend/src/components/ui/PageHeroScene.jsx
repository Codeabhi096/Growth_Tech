// Purpose: Five bespoke, live-animated Obsidian Teal React UI showcase scenes
//          so Portfolio, Case Studies, FAQ, Contact, and Quote each have a 100% unique,
//          content-relevant visual with zero reused stock/hero images.
// Key dependencies: React, PageHeroScene.css, global tokens.css & motion.css.

import React from 'react';
import './PageHeroScene.css';

function PortfolioScene() {
  return (
    <div className="phs-stage phs-portfolio" aria-hidden="true">
      <div className="phs-glow" />
      <div className="phs-browser">
        <div className="phs-browser-bar">
          <span className="phs-dots"><i /><i /><i /></span>
          <span className="phs-url">app.sernite.studio/deployments</span>
          <span className="phs-live-tag"><b /> Live</span>
        </div>
        <div className="phs-browser-body">
          <div className="phs-mini-kpis">
            <div><small>Conversion</small><strong>+38%</strong></div>
            <div><small>Load Speed</small><strong>0.8s</strong></div>
            <div><small>Uptime</small><strong>99.98%</strong></div>
          </div>
          <div className="phs-wave-bars">
            <span style={{ '--h': '38%', '--d': '0s' }} />
            <span style={{ '--h': '62%', '--d': '0.1s' }} />
            <span style={{ '--h': '50%', '--d': '0.2s' }} />
            <span style={{ '--h': '78%', '--d': '0.3s' }} />
            <span style={{ '--h': '68%', '--d': '0.4s' }} />
            <span style={{ '--h': '92%', '--d': '0.5s' }} />
            <span style={{ '--h': '84%', '--d': '0.6s' }} />
          </div>
          <div className="phs-list-rows">
            <div><span>Atlas Commerce</span><em>Shipped</em></div>
            <div><span>Pulse Operations</span><em>Active</em></div>
            <div><span>Northstar Mobile</span><em>99.9% SLA</em></div>
          </div>
        </div>
      </div>

      <div className="phs-phone">
        <div className="phs-phone-notch" />
        <small>Mobile App</small>
        <strong>3.2× Faster</strong>
        <div className="phs-phone-bar"><i /></div>
        <div className="phs-phone-chip">iOS · Android</div>
      </div>

      <div className="phs-orbit phs-orbit-top">
        <span className="phs-check">✓</span>
        <div>
          <strong>Production Releases</strong>
          <small>Zero-downtime rollouts</small>
        </div>
      </div>
    </div>
  );
}

function CaseStudiesScene() {
  const rows = [
    { label: 'Manual Handoffs', before: '100%', after: '58%', delta: '−42%' },
    { label: 'Mobile Checkout', before: '3.1s', after: '0.9s', delta: '3.2×' },
    { label: 'Release Confidence', before: '64%', after: '98%', delta: '+34%' },
  ];
  return (
    <div className="phs-stage phs-cases" aria-hidden="true">
      <div className="phs-glow" />
      <div className="phs-panel">
        <div className="phs-panel-head">
          <span className="phs-mono">VERIFIED OUTCOMES</span>
          <span className="phs-pill">Before → After</span>
        </div>
        <div className="phs-compare-list">
          {rows.map((row, idx) => (
            <div className="phs-compare-row" key={row.label}>
              <div className="phs-compare-top">
                <strong>{row.label}</strong>
                <span className="phs-delta">{row.delta}</span>
              </div>
              <div className="phs-track">
                <i className="phs-fill-before" style={{ '--w': `${62 - idx * 8}%` }} />
                <i className="phs-fill-after" style={{ '--w': `${88 - idx * 6}%`, '--delay': `${idx * 0.16}s` }} />
              </div>
              <div className="phs-compare-meta">
                <span>Before: {row.before}</span>
                <span>After: {row.after}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="phs-orbit phs-orbit-bottom">
        <span className="phs-check">↗</span>
        <div>
          <strong>6 Sectors Audited</strong>
          <small>Real business impact</small>
        </div>
      </div>
    </div>
  );
}

function FaqScene() {
  const items = [
    { q: 'Who owns the source code & cloud?', a: '100% client-owned from day one.' },
    { q: 'How fast can we kick off?', a: '3–5 business days after NDA.' },
    { q: 'Fixed scope or dedicated pod?', a: 'Both options, itemized in writing.' },
  ];
  return (
    <div className="phs-stage phs-faq" aria-hidden="true">
      <div className="phs-glow" />
      <div className="phs-panel">
        <div className="phs-search-mock">
          <span className="phs-search-dot" />
          <span>Ask about scope, IP, timelines…</span>
        </div>
        <div className="phs-qa-stack">
          {items.map((item, idx) => (
            <div
              className={`phs-qa-card ${idx === 0 ? 'is-active' : ''}`}
              key={item.q}
              style={{ '--delay': `${idx * 0.12}s` }}
            >
              <strong>{item.q}</strong>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="phs-orbit phs-orbit-top">
        <span className="phs-check">?</span>
        <div>
          <strong>Plain-English Clarity</strong>
          <small>Zero sales jargon</small>
        </div>
      </div>
    </div>
  );
}

function ContactScene() {
  return (
    <div className="phs-stage phs-contact" aria-hidden="true">
      <div className="phs-glow" />
      <div className="phs-radar">
        <span className="phs-ring r1" />
        <span className="phs-ring r2" />
        <span className="phs-ring r3" />
        <div className="phs-radar-core">
          <span className="phs-online-dot" />
          <strong>Direct Lead</strong>
          <small>Engineer online</small>
        </div>
      </div>

      <div className="phs-route-card phs-orbit-top">
        <span className="phs-check">✓</span>
        <div>
          <strong>1 Business Day SLA</strong>
          <small>Direct architect reply</small>
        </div>
      </div>

      <div className="phs-route-card phs-orbit-bottom">
        <span className="phs-check">🛡</span>
        <div>
          <strong>Mutual NDA Ready</strong>
          <small>Safe scoping workflow</small>
        </div>
      </div>
    </div>
  );
}

function QuoteScene() {
  const layers = [
    { step: '01', title: 'Discovery & Scope', meta: 'Written milestone breakdown', pct: '100%' },
    { step: '02', title: 'Architecture & UX', meta: 'Figma flows + API blueprint', pct: '78%' },
    { step: '03', title: 'Build & Launch', meta: 'Weekly live staging demos', pct: '54%' },
  ];
  return (
    <div className="phs-stage phs-quote" aria-hidden="true">
      <div className="phs-glow" />
      <div className="phs-blueprint">
        {layers.map((layer, idx) => (
          <div
            className="phs-blueprint-card"
            key={layer.step}
            style={{ '--idx': idx }}
          >
            <div className="phs-bp-head">
              <span className="phs-mono">STEP {layer.step}</span>
              <span className="phs-bp-status">{layer.pct}</span>
            </div>
            <strong>{layer.title}</strong>
            <small>{layer.meta}</small>
            <div className="phs-bp-bar">
              <i style={{ '--w': layer.pct }} />
            </div>
          </div>
        ))}
      </div>

      <div className="phs-orbit phs-orbit-top">
        <span className="phs-check">₹/$</span>
        <div>
          <strong>Itemized Pricing</strong>
          <small>No surprise billing</small>
        </div>
      </div>
    </div>
  );
}

export default function PageHeroScene({ variant = 'portfolio' }) {
  switch (variant) {
    case 'case-studies':
      return <CaseStudiesScene />;
    case 'faq':
      return <FaqScene />;
    case 'contact':
      return <ContactScene />;
    case 'quote':
      return <QuoteScene />;
    case 'portfolio':
    default:
      return <PortfolioScene />;
  }
}
