// Purpose: Render Sernite's Our Services directory page with all 10 clickable
// technology services, category filtering, and responsive layout.
// Key dependencies: homePageData.js, react-router-dom.
// State/Auth notes: Local Phase 1 data only; no backend requests required.

import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { homePageData } from '../../data/homePageData';
import './ServicesPage.css';

const serviceCategories = ['All', 'Web & Software', 'Mobile', 'Cloud & AI', 'Design & Commerce'];

const categoryMap = {
  '/web-development': 'Web & Software',
  '/software-development': 'Web & Software',
  '/crm-erp-development': 'Web & Software',
  '/mobile-app-development': 'Mobile',
  '/android-app-development': 'Mobile',
  '/ios-app-development': 'Mobile',
  '/cloud-computing': 'Cloud & AI',
  '/ai-machine-learning': 'Cloud & AI',
  '/ui-ux-design': 'Design & Commerce',
  '/e-commerce-development': 'Design & Commerce'
};

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return homePageData.services;
    return homePageData.services.filter((s) => categoryMap[s.path] === activeCategory);
  }, [activeCategory]);

  return (
    <main className="services-page">
      <section className="sv-hero">
        <div className="sv-hero-inner">
          <div>
            <span className="sv-eyebrow">Our Services</span>
            <h1>
              One partner, <em>complete</em> digital capability.
            </h1>
            <p className="sv-lede">
              Ten specialized engineering, cloud, AI, and design practices working together to build reliable systems around your business goals.
            </p>
            <div className="sv-hero-actions">
              <Link className="sv-btn-primary" to="/quote">
                Request a quote <span aria-hidden="true">↗</span>
              </Link>
              <Link className="sv-btn-outline" to="/portfolio">
                Explore our work
              </Link>
            </div>
          </div>

          <div className="sv-summary-card">
            <div className="sv-summary-item">
              <strong>10</strong>
              <span>Specialized services</span>
            </div>
            <div className="sv-summary-item">
              <strong>End-to-End</strong>
              <span>Strategy to support</span>
            </div>
            <div className="sv-summary-item">
              <strong>MERN + Cloud</strong>
              <span>Production architecture</span>
            </div>
            <div className="sv-summary-item">
              <strong>100%</strong>
              <span>Tailored to scope</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sv-section">
        <div className="sv-head">
          <div>
            <span className="sv-eyebrow">Service Directory</span>
            <h2>Choose a capability to explore</h2>
          </div>
          <div className="sv-filters" role="tablist" aria-label="Filter services by practice">
            {serviceCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`sv-filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="sv-grid">
          {filteredServices.map((service) => (
            <Link key={service.path} to={service.path} className="sv-card">
              <div className="sv-card-top">
                <span className="sv-num">{service.mark}</span>
                <span className="sv-cat">{categoryMap[service.path]}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <span className="sv-card-link">Explore service →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sv-cta">
        <div className="sv-cta-inner">
          <div>
            <span className="sv-eyebrow sv-eyebrow-light">Not sure where to start?</span>
            <h2>Let’s scope the right solution together.</h2>
            <p>Tell us what you want to build or modernize and we’ll recommend a practical path forward.</p>
          </div>
          <div className="sv-cta-actions">
            <Link className="sv-btn-light" to="/quote">
              Get a quote ↗
            </Link>
            <Link className="sv-btn-ghost" to="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
