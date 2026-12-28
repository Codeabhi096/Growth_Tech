// Purpose: Render Sernite's interactive Portfolio & Projects showcase with category filters,
// search, featured spotlight, and project preview modal.
// Key dependencies: portfolioData.js, react-router-dom.
// State/Auth notes: Local Phase 1 data only; no backend requests required.

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioCategories, portfolioProjects } from '../../data/portfolioData';
import './PortfolioPage.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const PORTFOLIO_IMAGE_BY_SLUG = {
  'atlas-commerce': '/media/portfolio/atlas-commerce.jpg',
  'pulse-operations': '/media/portfolio/pulse-operations.jpg',
  'northstar-mobile': '/media/portfolio/northstar-mobile.jpg',
  'meridian-cloud-migration': '/media/portfolio/meridian-cloud.jpg',
  'harbor-web-portal': '/media/portfolio/harbor-portal.jpg',
};

export default function PortfolioPage() {
  const [projects, setProjects] = useState(portfolioProjects);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    let active = true;
    fetch(`${API}/projects`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed'))))
      .then((data) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        const normalized = data.map((item, idx) => {
          const localMatch = portfolioProjects.find((p) => p.slug === item.slug);
          return {
            ...localMatch,
            ...item,
            client: item.client || localMatch?.client || 'Sernite Client',
            year: item.year || localMatch?.year || new Date(item.createdAt || Date.now()).getFullYear().toString(),
            duration: item.duration || localMatch?.duration || '12 weeks',
            highlights: localMatch?.highlights || [
              item.challenge || 'Tailored architecture around client workflows',
              item.solution || 'Full-stack delivery with modern tooling',
              item.outcome || 'Scalable, maintainable production release',
            ],
            image:
              item.image ||
              PORTFOLIO_IMAGE_BY_SLUG[item.slug] ||
              localMatch?.image ||
              `/media/portfolio/atlas-commerce.jpg`,
            technologies: Array.isArray(item.technologies) ? item.technologies : [],
            isPaid: localMatch?.isPaid ?? false,
          };
        });
        setProjects(normalized);
      })
      .catch(() => {
        if (active) setProjects(portfolioProjects);
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const set = new Set(['All', ...portfolioCategories.filter((c) => c !== 'All')]);
    projects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [projects]);

  const featuredProject = projects.find((p) => p.featured) || projects[0];

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
      const matchesSearch =
        !q ||
        project.title?.toLowerCase().includes(q) ||
        project.summary?.toLowerCase().includes(q) ||
        project.category?.toLowerCase().includes(q) ||
        (project.technologies || []).some((tech) => tech.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [projects, activeCategory, searchQuery]);

  return (
    <main className="portfolio-page">
      {/* Hero */}
      <section className="pf-hero pf-hero-video-wrap">
        <video
          className="pf-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source
            src="https://videos.pexels.com/video-files/5496001/5496001-sd_640_360_24fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="pf-hero-overlay" aria-hidden="true" />
        <div className="pf-hero-inner">
          <div>
            <span className="pf-eyebrow pf-eyebrow-light">Our Portfolio</span>
            <h1>
              Work built for <em>clarity</em> and real-world scale.
            </h1>
            <p className="pf-lede">
              Explore selected web platforms, mobile products, commerce engines, and custom operational systems designed and delivered with ambitious teams.
            </p>
            <div className="pf-hero-actions">
              <Link className="pf-btn-light" to="/quote">
                Start a project <span aria-hidden="true">↗</span>
              </Link>
              <Link className="pf-btn-ghost" to="/case-studies">
                View case studies
              </Link>
            </div>
          </div>

          <blockquote className="pf-hero-quote" aria-label="Our engineering philosophy">
            <p>
              “Great software doesn’t start with a framework — it starts by removing the friction your team and customers feel every day.”
            </p>
            <footer>
              <strong>Built for longevity</strong>
              <span>Clear architecture · Measurable outcomes</span>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Featured Spotlight */}
      {featuredProject && (
        <section className="pf-section pf-spotlight-wrap">
          <div className="pf-spotlight">
            <div className="pf-spotlight-media">
              <img src={featuredProject.image} alt={featuredProject.title} />
              <span className="pf-badge">{featuredProject.category}</span>
            </div>
            <div className="pf-spotlight-body">
              <span className="pf-eyebrow">Featured Project · {featuredProject.year}</span>
              <h2>{featuredProject.title}</h2>
              <p>{featuredProject.summary}</p>
              <ul className="pf-highlights">
                {featuredProject.highlights.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pf-tags">
                {featuredProject.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="pf-spotlight-actions">
                <button
                  type="button"
                  className="pf-btn-primary"
                  onClick={() => setSelectedProject(featuredProject)}
                >
                  {featuredProject.isPaid
                    ? `🔒 Unlock sample (${featuredProject.price})`
                    : 'Quick overview'}
                </button>
                <button
                  type="button"
                  className="pf-text-link pf-link-btn"
                  onClick={() => setSelectedProject(featuredProject)}
                >
                  View access options →
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filter & Grid */}
      <section className="pf-section pf-catalog">
        <div className="pf-catalog-head">
          <div>
            <span className="pf-eyebrow">Project Archive</span>
            <h2>Browse by capability</h2>
          </div>
          <label className="pf-search">
            <span className="sr-only">Search projects</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, tech, or domain…"
            />
          </label>
        </div>

        <div className="pf-filters" role="tablist" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`pf-filter-pill ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="pf-empty">
            <h3>No matching projects found</h3>
            <p>Try clearing your search or switching to another category.</p>
            <button
              type="button"
              className="pf-btn-outline"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="pf-grid">
            {filteredProjects.map((project) => (
              <article className="pf-card" key={project.slug}>
                <div className="pf-card-media">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <span className="pf-card-cat">{project.category}</span>
                </div>
                <div className="pf-card-body">
                  <div className="pf-card-meta">
                    <span>{project.client}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="pf-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="pf-card-footer">
                    <button
                      type="button"
                      className="pf-card-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      {project.isPaid ? `🔒 Unlock (${project.price})` : 'Preview brief'}
                    </button>
                    <button
                      type="button"
                      className="pf-text-link pf-link-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      {project.isPaid ? 'Paid sample →' : 'Details →'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="pf-cta">
        <div className="pf-cta-inner">
          <div>
            <span className="pf-eyebrow pf-eyebrow-light">Ready to build?</span>
            <h2>Have a product or modernization goal in mind?</h2>
            <p>Share your requirements and our team will propose a clear, practical roadmap.</p>
          </div>
          <div className="pf-cta-actions">
            <Link className="pf-btn-light" to="/quote">
              Request a quote ↗
            </Link>
            <Link className="pf-btn-ghost" to="/contact">
              Contact Sernite
            </Link>
          </div>
        </div>
      </section>

      {/* Paid Access / Preview Modal */}
      {selectedProject && (
        <div
          className="pf-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pf-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="pf-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pf-modal-close"
              aria-label="Close project preview"
              onClick={() => setSelectedProject(null)}
            >
              ×
            </button>
            <div className="pf-modal-media-wrap">
              <img
                className={`pf-modal-img ${selectedProject.isPaid ? 'is-locked' : ''}`}
                src={selectedProject.image}
                alt={selectedProject.title}
              />
              {selectedProject.isPaid && (
                <div className="pf-lock-overlay">
                  <span className="pf-lock-pill">🔒 Paid Content · {selectedProject.price}</span>
                  <p>Full sample project &amp; live walkthrough require client access.</p>
                </div>
              )}
            </div>
            <div className="pf-modal-content">
              <span className="pf-eyebrow">
                {selectedProject.category} · {selectedProject.duration}
              </span>
              <h2 id="pf-modal-title">{selectedProject.title}</h2>
              <p className="pf-modal-lead">{selectedProject.summary}</p>
              {selectedProject.isPaid ? (
                <div className="pf-paid-box">
                  <h4>What you unlock with {selectedProject.accessLabel} ({selectedProject.price})</h4>
                  <ul>
                    <li>Complete technical architecture &amp; module breakdown</li>
                    <li>Interactive UI/UX walkthrough and screen flows</li>
                    <li>Private demo link &amp; implementation checklist</li>
                  </ul>
                </div>
              ) : (
                <>
                  <div className="pf-modal-cols">
                    <div>
                      <h4>Challenge</h4>
                      <p>{selectedProject.challenge}</p>
                    </div>
                    <div>
                      <h4>Solution</h4>
                      <p>{selectedProject.solution}</p>
                    </div>
                  </div>
                  <div className="pf-modal-outcome">
                    <h4>Outcome</h4>
                    <p>{selectedProject.outcome}</p>
                  </div>
                </>
              )}
              <div className="pf-modal-actions">
                <Link
                  className="pf-btn-primary"
                  to="/quote"
                  onClick={() => setSelectedProject(null)}
                >
                  {selectedProject.isPaid ? `Request paid access (${selectedProject.price})` : 'Discuss similar build'}
                </Link>
                <Link
                  className="pf-btn-outline"
                  to="/login"
                  onClick={() => setSelectedProject(null)}
                >
                  Sign in to unlock
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
