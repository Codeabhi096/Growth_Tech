// Purpose: Render Sernite's Case Studies page detailing client context, challenges,
// solutions, implementation approaches, deliverables, outcomes, and related services.
// Key dependencies: caseStudiesData (categories & fallback), CaseStudiesPage.css.
// State/Auth notes: Fetches case studies from GET /api/projects and enriches with local metadata.

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { caseStudiesData, caseStudyCategories } from '../../data/caseStudiesData';
import './CaseStudiesPage.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const CASE_STUDY_FALLBACK_IMAGES = [
  'https://images.pexels.com/photos/5912324/pexels-photo-5912324.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1600',
];

const METHODOLOGY_STEPS = [
  {
    num: '01',
    title: 'Context & Discovery',
    description: 'We study real operational bottlenecks, stakeholders, and existing tools before proposing architecture.'
  },
  {
    num: '02',
    title: 'Focused Solution Design',
    description: 'Clear UX flows, data models, and phased milestones eliminate guesswork and unnecessary complexity.'
  },
  {
    num: '03',
    title: 'Iterative Delivery',
    description: 'Working increments ship early for review, testing, and refinement alongside your team.'
  },
  {
    num: '04',
    title: 'Verified Outcomes',
    description: 'Every release is checked against usability, reliability, security, and maintainability goals.'
  }
];

export default function CaseStudiesPage() {
  const [studies, setStudies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedStudy, setSelectedStudy] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`${API}/projects`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed to load case studies'))))
      .then((data) => {
        if (!active) return;
        if (!Array.isArray(data) || data.length === 0) {
          setStudies(caseStudiesData);
          setError('');
          return;
        }
        const normalized = data.map((item, idx) => {
          const localMatch = caseStudiesData.find(
            (cs) =>
              cs.slug === item.slug ||
              cs.projectPath === `/projects/${item.slug}` ||
              cs.title.toLowerCase() === item.title?.toLowerCase()
          );
          return {
            slug: item.slug,
            code: localMatch?.code || `CS-${String(idx + 1).padStart(2, '0')}`,
            title: item.title,
            client: item.client || localMatch?.client || 'Sernite Client',
            industry: item.industry || localMatch?.industry || item.category || 'Technology',
            category: item.category === 'CRM / ERP' ? 'CRM & ERP' : item.category || localMatch?.category || 'Web Platform',
            year: item.year || localMatch?.year || new Date(item.createdAt || Date.now()).getFullYear().toString(),
            duration: item.duration || localMatch?.duration || '16 weeks',
            featured: Boolean(item.featured),
            image: item.image || localMatch?.image || CASE_STUDY_FALLBACK_IMAGES[idx % CASE_STUDY_FALLBACK_IMAGES.length],
            imageAlt: localMatch?.imageAlt || `${item.title} case study preview`,
            summary: item.summary || localMatch?.summary || '',
            context: item.context || localMatch?.context || item.challenge || 'Client modernization initiative.',
            challenge: item.challenge || localMatch?.challenge || 'Legacy workflows limited visibility and speed.',
            solution: item.solution || localMatch?.solution || 'Sernite designed and delivered a unified full-stack platform.',
            approach: Array.isArray(item.approach) && item.approach.length > 0
              ? item.approach
              : localMatch?.approach || [
                  'Aligned stakeholders on core workflows and measurable outcomes.',
                  'Designed accessible interfaces and modular API architecture.',
                  'Delivered in iterative milestones with production validation.',
                ],
            deliverables: Array.isArray(item.deliverables) && item.deliverables.length > 0
              ? item.deliverables
              : localMatch?.deliverables || [
                  'Production web/mobile application',
                  'Backend API and MongoDB persistence',
                  'Documentation and deployment runbook',
                ],
            outcomes: Array.isArray(item.outcomes) && item.outcomes.length > 0
              ? item.outcomes
              : localMatch?.outcomes || [
                  { metric: 'Outcome', label: item.outcome || 'Reliable, scalable platform ready for growth' },
                ],
            technologies: Array.isArray(item.technologies) && item.technologies.length > 0
              ? item.technologies
              : localMatch?.technologies || ['React', 'Node.js', 'MongoDB'],
            relatedServices: Array.isArray(item.relatedServices) && item.relatedServices.length > 0
              ? item.relatedServices
              : localMatch?.relatedServices || [
                  { label: 'Software Development', path: '/software-development' },
                  { label: 'Web Development', path: '/web-development' },
                ],
            projectPath: `/projects/${item.slug}`,
          };
        });
        setStudies(normalized);
        setError('');
      })
      .catch(() => {
        if (active) {
          setStudies(caseStudiesData);
          setError('');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Close modal with Escape key and lock background scroll while open
  useEffect(() => {
    if (!selectedStudy) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedStudy(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedStudy]);

  const featuredStudy = useMemo(
    () => studies.find((item) => item.featured) || studies[0] || null,
    [studies]
  );

  const filteredStudies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return studies.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.challenge.toLowerCase().includes(q) ||
        item.technologies.some((tech) => tech.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [studies, activeCategory, query]);

  if (loading) {
    return (
      <main className="case-studies-page">
        <section className="cs-state-box" role="status">
          <span className="cs-eyebrow">Loading</span>
          <h1>Loading Sernite case studies…</h1>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="case-studies-page">
        <section className="cs-state-box" role="alert">
          <span className="cs-eyebrow">Unavailable</span>
          <h1>Case studies could not be loaded.</h1>
          <p>{error}</p>
          <Link className="cs-btn-primary" to="/portfolio">
            Browse portfolio →
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="case-studies-page">
      {/* Hero */}
      <section className="cs-hero" aria-labelledby="cs-hero-title">
        <div className="cs-hero-inner">
          <div className="cs-hero-copy">
            <span className="cs-eyebrow cs-eyebrow-light">Case Studies</span>
            <h1 id="cs-hero-title">
              Real challenges, <em>thoughtful</em> solutions, lasting outcomes.
            </h1>
            <p className="cs-lede">
              A closer look at how Sernite approaches complex business problems—from initial discovery and architecture through delivery and measurable operational clarity.
            </p>
            <div className="cs-hero-actions">
              <a className="cs-btn-light" href="#cs-explorer">
                Explore case studies <span aria-hidden="true">↓</span>
              </a>
              <Link className="cs-btn-ghost" to="/quote">
                Discuss your project ↗
              </Link>
            </div>
          </div>

          <div className="cs-hero-metrics" aria-label="Case study archive summary">
            <div className="cs-metric-card">
              <strong>{String(studies.length).padStart(2, '0')}</strong>
              <span>Detailed case studies across core industries</span>
            </div>
            <div className="cs-metric-card">
              <strong>End-to-End</strong>
              <span>Context, architecture, deliverables &amp; outcomes</span>
            </div>
            <div className="cs-metric-card">
              <strong>6 Sectors</strong>
              <span>Operations, healthcare, cloud, retail, finance &amp; AI</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Case Study Spotlight */}
      {featuredStudy && (
        <section className="cs-section cs-spotlight-wrap" aria-labelledby="cs-featured-title">
          <div className="cs-section-head">
            <div>
              <span className="cs-eyebrow">Featured Case Study · {featuredStudy.code}</span>
              <h2 id="cs-featured-title">{featuredStudy.title}</h2>
            </div>
            <p>{featuredStudy.context}</p>
          </div>

          <article className="cs-spotlight">
            <div className="cs-spotlight-media">
              <img src={featuredStudy.image} alt={featuredStudy.imageAlt} />
              <div className="cs-spotlight-badge-row">
                <span className="cs-pill-dark">{featuredStudy.category}</span>
                <span className="cs-pill-light">
                  {featuredStudy.duration} · {featuredStudy.year}
                </span>
              </div>
            </div>

            <div className="cs-spotlight-body">
              <div className="cs-meta-strip">
                <div>
                  <span>Client</span>
                  <strong>{featuredStudy.client}</strong>
                </div>
                <div>
                  <span>Industry</span>
                  <strong>{featuredStudy.industry}</strong>
                </div>
              </div>

              <div className="cs-cs-pair">
                <div>
                  <h3>The Challenge</h3>
                  <p>{featuredStudy.challenge}</p>
                </div>
                <div>
                  <h3>Our Solution</h3>
                  <p>{featuredStudy.solution}</p>
                </div>
              </div>

              <div className="cs-outcome-row">
                {featuredStudy.outcomes.map((outcome) => (
                  <div className="cs-outcome-item" key={outcome.metric}>
                    <strong>{outcome.metric}</strong>
                    <span>{outcome.label}</span>
                  </div>
                ))}
              </div>

              <div className="cs-spotlight-footer">
                <div className="cs-tags">
                  {featuredStudy.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="cs-spotlight-actions">
                  <button
                    type="button"
                    className="cs-btn-primary"
                    onClick={() => setSelectedStudy(featuredStudy)}
                  >
                    Read full case study →
                  </button>
                  <Link className="cs-text-link" to={featuredStudy.relatedServices[0].path}>
                    {featuredStudy.relatedServices[0].label} ↗
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Filterable Case Studies Explorer */}
      <section className="cs-section cs-explorer" id="cs-explorer" aria-labelledby="cs-archive-title">
        <div className="cs-explorer-head">
          <div>
            <span className="cs-eyebrow">Full Archive</span>
            <h2 id="cs-archive-title">Browse by capability or domain</h2>
          </div>
          <label className="cs-search">
            <span className="cs-sr-only">Search case studies</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search client, challenge, or tech…"
            />
          </label>
        </div>

        <div className="cs-filters" role="tablist" aria-label="Filter case studies by category">
          {caseStudyCategories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`cs-filter-pill${activeCategory === category ? ' is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredStudies.length === 0 ? (
          <div className="cs-empty">
            <h3>No case studies match your filter</h3>
            <p>Try another keyword or reset back to all categories.</p>
            <button
              type="button"
              className="cs-btn-outline"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
            >
              Show all case studies
            </button>
          </div>
        ) : (
          <div className="cs-grid">
            {filteredStudies.map((study) => (
              <article className="cs-card" key={study.slug}>
                <div className="cs-card-media">
                  <img src={study.image} alt={study.imageAlt} loading="lazy" />
                  <span className="cs-card-code">{study.code}</span>
                  <span className="cs-card-cat">{study.category}</span>
                </div>

                <div className="cs-card-body">
                  <div className="cs-card-meta">
                    <span>{study.client}</span>
                    <span>
                      {study.duration} · {study.year}
                    </span>
                  </div>
                  <h3>{study.title}</h3>
                  <p className="cs-card-summary">{study.summary}</p>

                  <div className="cs-card-mini-block">
                    <span className="cs-mini-label">Challenge</span>
                    <p>{study.challenge}</p>
                  </div>

                  <div className="cs-tags">
                    {study.technologies.slice(0, 4).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="cs-card-services">
                    {study.relatedServices.slice(0, 2).map((service) => (
                      <Link key={service.path} to={service.path} className="cs-service-link">
                        {service.label}
                      </Link>
                    ))}
                  </div>

                  <div className="cs-card-footer">
                    <button
                      type="button"
                      className="cs-card-btn"
                      onClick={() => setSelectedStudy(study)}
                    >
                      Read case study →
                    </button>
                    <Link className="cs-text-link" to="/quote">
                      Similar project?
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Delivery Approach Band */}
      <section className="cs-section cs-method" aria-labelledby="cs-method-title">
        <div className="cs-section-head">
          <div>
            <span className="cs-eyebrow cs-eyebrow-light">How We Deliver</span>
            <h2 id="cs-method-title">A repeatable path from problem to outcome.</h2>
          </div>
          <p>
            Every engagement follows a clear, accountable structure so stakeholders always see progress, risks, and deliverables in plain language.
          </p>
        </div>

        <div className="cs-method-grid">
          {METHODOLOGY_STEPS.map((step) => (
            <article className="cs-method-card" key={step.num}>
              <span>{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cs-cta" aria-labelledby="cs-cta-title">
        <div className="cs-cta-inner">
          <div>
            <span className="cs-eyebrow cs-eyebrow-light">Start Your Project</span>
            <h2 id="cs-cta-title">Facing a similar operational or technical challenge?</h2>
            <p>
              Tell us what you want to improve. We will outline a practical roadmap tailored to your team, timeline, and budget.
            </p>
          </div>
          <div className="cs-cta-actions">
            <Link className="cs-btn-light" to="/quote">
              Request a quote ↗
            </Link>
            <Link className="cs-btn-ghost" to="/contact">
              Contact Sernite
            </Link>
          </div>
        </div>
      </section>

      {/* Full Case Study Detail Modal */}
      {selectedStudy && (
        <div
          className="cs-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cs-modal-title"
          onClick={() => setSelectedStudy(null)}
        >
          <div className="cs-modal" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="cs-modal-close"
              aria-label="Close case study details"
              onClick={() => setSelectedStudy(null)}
            >
              ×
            </button>

            <div className="cs-modal-media">
              <img src={selectedStudy.image} alt={selectedStudy.imageAlt} />
              <div className="cs-modal-overlay">
                <span className="cs-pill-dark">
                  {selectedStudy.code} · {selectedStudy.category}
                </span>
                <span className="cs-pill-light">
                  {selectedStudy.duration} · {selectedStudy.year}
                </span>
              </div>
            </div>

            <div className="cs-modal-body">
              <div className="cs-modal-header">
                <span className="cs-eyebrow">
                  {selectedStudy.client} · {selectedStudy.industry}
                </span>
                <h2 id="cs-modal-title">{selectedStudy.title}</h2>
                <p className="cs-modal-lead">{selectedStudy.context}</p>
              </div>

              <div className="cs-modal-grid">
                <section className="cs-modal-box">
                  <h3>Challenge</h3>
                  <p>{selectedStudy.challenge}</p>
                </section>
                <section className="cs-modal-box">
                  <h3>Proposed Solution</h3>
                  <p>{selectedStudy.solution}</p>
                </section>
              </div>

              <section className="cs-modal-section">
                <h3>Implementation Approach</h3>
                <ol className="cs-approach-list">
                  {selectedStudy.approach.map((step, index) => (
                    <li key={step}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <p>{step}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <div className="cs-modal-grid">
                <section className="cs-modal-section">
                  <h3>Key Deliverables</h3>
                  <ul className="cs-deliverables">
                    {selectedStudy.deliverables.map((item) => (
                      <li key={item}>
                        <span aria-hidden="true">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="cs-modal-section">
                  <h3>Project Outcomes</h3>
                  <div className="cs-modal-outcomes">
                    {selectedStudy.outcomes.map((outcome) => (
                      <div key={outcome.metric}>
                        <strong>{outcome.metric}</strong>
                        <span>{outcome.label}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <div className="cs-modal-meta-row">
                <div>
                  <span className="cs-mini-label">Technologies Used</span>
                  <div className="cs-tags">
                    {selectedStudy.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="cs-mini-label">Related Services</span>
                  <div className="cs-service-pills">
                    {selectedStudy.relatedServices.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="cs-service-pill"
                        onClick={() => setSelectedStudy(null)}
                      >
                        {service.label} →
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="cs-modal-actions">
                <Link
                  className="cs-btn-primary"
                  to="/quote"
                  onClick={() => setSelectedStudy(null)}
                >
                  Discuss a similar project ↗
                </Link>
                <Link
                  className="cs-btn-outline"
                  to="/contact"
                  onClick={() => setSelectedStudy(null)}
                >
                  Contact our team
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
