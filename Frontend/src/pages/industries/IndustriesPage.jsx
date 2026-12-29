// Purpose: Render Sernite's dynamic, animated Industries We Serve page with
// interactive sector spotlight, unique HD visuals, and service/quote links.
// Key dependencies: industriesData.js, react-router-dom.
// State/Auth notes: Local Phase 1 data only; no backend requests required.

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { industriesData } from '../../data/industriesData';
import AnimatedPageVisual from '../../components/ui/AnimatedPageVisual';
import './IndustriesPage.css';

const HERO_SLIDES = industriesData.slice(0, 4);

export default function IndustriesPage() {
  const [activeId, setActiveId] = useState(industriesData[0].id);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const activeSector =
    industriesData.find((sector) => sector.id === activeId) || industriesData[0];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const handleSelectSector = (id) => {
    setActiveId(id);
    const spotlight = document.getElementById('industry-spotlight');
    if (spotlight && window.innerWidth <= 900) {
      spotlight.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="industries-page">
      {/* Hero with Full-Background Step-by-Step Sliding Transparent Images */}
      <section className="ind-hero">
        <div className="ind-hero-bg-slider" aria-hidden="true">
          <div
            className="ind-hero-bg-track"
            style={{ transform: `translateX(-${heroSlideIndex * 100}%)` }}
          >
            {HERO_SLIDES.map((sector) => (
              <div className="ind-hero-bg-slide" key={sector.id}>
                <img src={sector.image} alt="" />
              </div>
            ))}
          </div>
          <div className="ind-hero-bg-overlay" />
        </div>

        <div className="ind-hero-inner">
          <div className="ind-hero-content">
            <span className="ind-eyebrow ind-eyebrow-light">Industries We Serve</span>
            <h1>
              Expertise shaped by your <em>sector</em>.
            </h1>
            <p className="ind-lede">
              We combine cross-industry engineering standards with a practical understanding of regulated, operational, and customer-facing environments.
            </p>
            <div className="ind-hero-actions">
              <Link className="ind-btn-light" to="/quote">
                Discuss your industry <span aria-hidden="true">↗</span>
              </Link>
              <a className="ind-btn-ghost" href="#industry-spotlight">
                Explore sectors
              </a>
            </div>
          </div>

          <AnimatedPageVisual
            src="/media/pages/industries-hero.jpg"
            alt="Multi-sector enterprise analytics hub showing connected finance, healthcare, logistics, and retail dashboards"
            variant="dark"
            topCard={{ icon: '✓', title: '6 Core Sectors', subtitle: 'Regulated & high-scale', pulse: true }}
            bottomCard={{ icon: 'bars', title: 'Domain Ready', subtitle: 'Audit-safe workflows' }}
          />
        </div>
      </section>

      {/* Interactive Sector Spotlight */}
      <section className="ind-section ind-spotlight-section" id="industry-spotlight">
        <div className="ind-section-head">
          <div>
            <span className="ind-eyebrow">Interactive Sector Explorer</span>
            <h2>Select an industry to see how we help</h2>
          </div>
          <p>
            Switch between sectors to inspect common operational bottlenecks, our technical approach, and expected outcomes.
          </p>
        </div>

        <div className="ind-tabs" role="tablist" aria-label="Industries selector">
          {industriesData.map((sector) => {
            const isActive = sector.id === activeSector.id;
            return (
              <button
                key={sector.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ind-tab-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveId(sector.id)}
              >
                <span className="ind-tab-code">{sector.code}</span>
                <span>{sector.name}</span>
              </button>
            );
          })}
        </div>

        <article className="ind-spotlight-card" key={activeSector.id} role="tabpanel">
          <div className="ind-spotlight-media">
            <img src={activeSector.image} alt={activeSector.name} />
            <div className="ind-spotlight-overlay">
              <span className="ind-badge">Sector {activeSector.code}</span>
              <h3>{activeSector.name}</h3>
            </div>
          </div>

          <div className="ind-spotlight-body">
            <p className="ind-spotlight-tagline">{activeSector.tagline}</p>

            <div className="ind-cs-grid">
              <div className="ind-cs-block">
                <h4>Industry Challenge</h4>
                <p>{activeSector.challenge}</p>
              </div>
              <div className="ind-cs-block">
                <h4>Sernite Solution</h4>
                <p>{activeSector.solution}</p>
              </div>
            </div>

            <div className="ind-outcomes">
              <h4>Key Outcomes</h4>
              <ul>
                {activeSector.outcomes.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ind-related-services">
              <span>Recommended capabilities:</span>
              <div className="ind-service-pills">
                {activeSector.services.map((srv) => (
                  <Link key={srv.path} to={srv.path} className="ind-service-pill">
                    {srv.label} →
                  </Link>
                ))}
              </div>
            </div>

            <div className="ind-spotlight-actions">
              <Link className="ind-btn-primary" to="/quote">
                Enquire for {activeSector.name} ↗
              </Link>
              <Link className="ind-text-link" to="/contact">
                Talk to a specialist →
              </Link>
            </div>
          </div>
        </article>
      </section>

      {/* All Sectors Grid */}
      <section className="ind-section ind-grid-section">
        <div className="ind-section-head">
          <div>
            <span className="ind-eyebrow">All Sectors</span>
            <h2>Six core industries, one accountable team</h2>
          </div>
          <p>Click any sector card to inspect its solutions above or request a tailored consultation.</p>
        </div>

        <div className="ind-grid">
          {industriesData.map((sector) => (
            <article
              key={sector.id}
              className={`ind-card ${sector.id === activeSector.id ? 'is-selected' : ''}`}
            >
              <div className="ind-card-media">
                <img src={sector.image} alt={sector.name} loading="lazy" />
                <span className="ind-card-code">{sector.code}</span>
              </div>
              <div className="ind-card-body">
                <h3>{sector.name}</h3>
                <p>{sector.tagline}</p>
                <div className="ind-card-footer">
                  <button
                    type="button"
                    className="ind-card-inspect"
                    onClick={() => handleSelectSector(sector.id)}
                  >
                    Inspect sector
                  </button>
                  <Link className="ind-text-link" to="/quote">
                    Enquire →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="ind-cta">
        <div className="ind-cta-inner">
          <div>
            <span className="ind-eyebrow ind-eyebrow-light">Ready to modernize?</span>
            <h2>Need a solution tailored to your industry?</h2>
            <p>Share your operational context and we will outline a clear, realistic architecture.</p>
          </div>
          <div className="ind-cta-actions">
            <Link className="ind-btn-light" to="/quote">
              Request a quote ↗
            </Link>
            <Link className="ind-btn-ghost" to="/services">
              Explore services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
