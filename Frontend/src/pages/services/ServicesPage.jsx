// Purpose: Render Sernite's Our Services directory page with all 10 clickable
// technology services, unique relevant photography, animated filter transitions, and responsive layout.
// Key dependencies: homePageData.js, servicePagesData.js, react-router-dom, ServicesPage.css.
// State/Auth notes: Local static data only; no backend requests required.

import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { homePageData } from '../../data/homePageData';
import { servicePagesData } from '../../data/servicePagesData';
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
  '/e-commerce-development': 'Design & Commerce',
};

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const servicesWithMedia = useMemo(
    () =>
      homePageData.services.map((service) => {
        const slug = service.path.replace(/^\//, '');
        const detail = servicePagesData[slug];
        return {
          ...service,
          slug,
          category: categoryMap[service.path] || 'Technology',
          image: detail?.image,
          imageAlt: detail?.imageAlt || service.title,
          technologies: detail?.technologies?.slice(0, 3) || [],
        };
      }),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts = { All: servicesWithMedia.length };
    serviceCategories.slice(1).forEach((cat) => {
      counts[cat] = servicesWithMedia.filter((s) => s.category === cat).length;
    });
    return counts;
  }, [servicesWithMedia]);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return servicesWithMedia;
    return servicesWithMedia.filter((s) => s.category === activeCategory);
  }, [activeCategory, servicesWithMedia]);

  return (
    <main className="services-page">
      {/* Animated Hero */}
      <section className="sv-hero">
        <div className="sv-hero-orb sv-hero-orb-1" aria-hidden="true" />
        <div className="sv-hero-orb sv-hero-orb-2" aria-hidden="true" />

        <div className="sv-hero-inner">
          <div className="sv-hero-copy">
            <span className="sv-eyebrow sv-eyebrow-light">Our Services</span>
            <h1>
              One partner, <em>complete</em> digital capability.
            </h1>
            <p className="sv-lede">
              Ten specialized engineering, cloud, AI, and design practices working together to build reliable systems around your business goals.
            </p>
            <div className="sv-hero-actions">
              <Link className="sv-btn-light" to="/quote">
                Request a quote <span aria-hidden="true">↗</span>
              </Link>
              <Link className="sv-btn-ghost" to="/portfolio">
                Explore our work
              </Link>
            </div>
          </div>

          <div className="sv-summary-card" aria-label="Service overview highlights">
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

      {/* Service Directory Grid with Unique Images */}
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
                className={`sv-filter-pill${activeCategory === cat ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                <span>{cat}</span>
                <small>{categoryCounts[cat]}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="sv-grid">
          {filteredServices.map((service, index) => (
            <Link
              key={`${activeCategory}-${service.path}`}
              to={service.path}
              className="sv-card"
              style={{ animationDelay: `${Math.min(index * 55, 385)}ms` }}
            >
              <div className="sv-card-media">
                {service.image && (
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div className="sv-card-scrim" aria-hidden="true" />
                <span className="sv-num-badge">{service.mark}</span>
                <span className="sv-cat-badge">{service.category}</span>
              </div>

              <div className="sv-card-body">
                <h3>{service.title}</h3>
                <p>{service.summary}</p>

                {service.technologies.length > 0 && (
                  <div className="sv-card-tags" aria-label="Key technologies">
                    {service.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                )}

                <div className="sv-card-foot">
                  <span className="sv-card-link">Explore service</span>
                  <b className="sv-card-arrow" aria-hidden="true">→</b>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="sv-cta">
        <div className="sv-cta-inner">
          <div>
            <span className="sv-eyebrow sv-eyebrow-light">Not sure where to start?</span>
            <h2>Let’s scope the right solution together.</h2>
            <p>Tell us what you want to build or modernize and we’ll recommend a practical path forward.</p>
          </div>
          <div className="sv-cta-actions">
            <Link className="sv-btn-light" to="/quote">
              Get a quote <span aria-hidden="true">↗</span>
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
