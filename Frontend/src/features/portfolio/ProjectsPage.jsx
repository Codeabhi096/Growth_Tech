// Purpose: Render Page 18 (Our Projects) with project-focused cards, category & technology filters,
// related services, case study links, and live backend integration with local fallback.
// Key dependencies: React, React Router, portfolioData.js, ProjectsPage.css.
// State/Auth notes: Public page; fetches GET /api/projects and falls back to portfolioProjects if offline.

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioProjects } from '../../data/portfolioData';
import AnimatedPageVisual from '../../components/ui/AnimatedPageVisual';
import PageHeroBackdrop from '../../components/ui/PageHeroBackdrop';
import './ProjectsPage.css';

import { API_URL } from '../../config/api';

const API = API_URL;

const PROJECT_IMAGE_BY_SLUG = {
  'atlas-commerce': '/media/portfolio/atlas-commerce.jpg',
  'pulse-operations': '/media/portfolio/pulse-operations.jpg',
  'northstar-mobile': '/media/portfolio/northstar-mobile.jpg',
  'meridian-cloud-migration': '/media/portfolio/meridian-cloud.jpg',
  'harbor-web-portal': '/media/portfolio/harbor-portal.jpg',
};

const FALLBACK_IMAGES = [
  '/media/portfolio/atlas-commerce.jpg',
  '/media/portfolio/pulse-operations.jpg',
  '/media/portfolio/northstar-mobile.jpg',
  '/media/portfolio/meridian-cloud.jpg',
  '/media/portfolio/harbor-portal.jpg',
];

const resolveProjectImage = (project, index) =>
  project.image ||
  PROJECT_IMAGE_BY_SLUG[project.slug] ||
  FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;
    fetch(`${API}/projects`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed'))))
      .then((data) => {
        if (active) {
          setProjects(Array.isArray(data) && data.length > 0 ? data : portfolioProjects);
        }
      })
      .catch(() => {
        if (active) setProjects(portfolioProjects);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      const matchesQuery =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.summary?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        (p.technologies || []).some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [projects, activeCategory, search]);

  return (
    <main className="projects-page">
      <section className="prj-hero">
        <PageHeroBackdrop variant="projects" />
        <div className="prj-hero-inner">
          <div>
            <span className="prj-eyebrow prj-eyebrow-light">Our Projects</span>
            <h1>
              Engineered platforms built for <em>real-world</em> operations.
            </h1>
            <p className="prj-lede">
              Explore Sernite’s project directory across web platforms, custom CRM/ERP suites, mobile apps, cloud migrations, and AI systems.
            </p>
            <div className="prj-hero-actions">
              <Link className="prj-btn-light" to="/quote">
                Start a project ↗
              </Link>
              <Link className="prj-btn-ghost" to="/case-studies">
                View case studies
              </Link>
            </div>
          </div>

          <AnimatedPageVisual
            src="/media/pages/projects-hero.jpg"
            alt="Engineering workstation showing modular architecture graphs and clean UI dashboards"
            variant="dark"
            topCard={{ icon: '✓', title: `${String(projects.length).padStart(2, '0')} Showcased Builds`, subtitle: 'Live & archived systems', pulse: true }}
            bottomCard={{ icon: 'bars', title: 'MERN + Cloud', subtitle: 'Zero vendor lock-in' }}
          />
        </div>
      </section>

      <section className="prj-section">
        <div className="prj-controls">
          <div className="prj-filters" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`prj-filter-pill${activeCategory === cat ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="prj-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects or technologies…"
            aria-label="Search projects"
          />
        </div>

        {loading ? (
          <div className="prj-state" role="status">
            Loading projects…
          </div>
        ) : filtered.length === 0 ? (
          <div className="prj-state">
            <h3>No projects match your filter</h3>
            <p>Try another keyword or reset back to all categories.</p>
            <button
              type="button"
              className="prj-btn-outline"
              onClick={() => {
                setActiveCategory('All');
                setSearch('');
              }}
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="prj-grid">
            {filtered.map((project, idx) => (
              <article className="prj-card" key={project._id || project.slug}>
                <Link className="prj-card-media" to={`/projects/${project.slug}`}>
                  <img
                    src={resolveProjectImage(project, idx)}
                    alt={project.title}
                    loading="lazy"
                  />
                  <span className="prj-card-num">{String(idx + 1).padStart(2, '0')}</span>
                  {project.category && <span className="prj-card-cat">{project.category}</span>}
                </Link>

                <div className="prj-card-body">
                  <h3>
                    <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p>{project.summary}</p>

                  <div className="prj-tags">
                    {(project.technologies || []).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="prj-card-footer">
                    <Link className="prj-btn-sm" to={`/projects/${project.slug}`}>
                      View project →
                    </Link>
                    <Link className="prj-text-link" to="/case-studies">
                      Case studies
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="prj-cta">
        <div className="prj-cta-inner">
          <div>
            <span className="prj-eyebrow prj-eyebrow-light">Ready to build?</span>
            <h2>Want to discuss a similar architecture?</h2>
            <p>Share your goals and our team will recommend a clear, practical build plan.</p>
          </div>
          <div className="prj-cta-actions">
            <Link className="prj-btn-light" to="/quote">
              Request a quote ↗
            </Link>
            <Link className="prj-btn-ghost" to="/services">
              Explore services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
