// Purpose: Render individual project details (/projects/:slug) with challenge, solution,
// outcome, technology stack, related services, and case study links.
// Key dependencies: React, React Router, portfolioData.js, ProjectsPage.css.
// State/Auth notes: Fetches GET /api/projects/:slug with fallback to local portfolioProjects.

import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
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

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`${API}/projects/${slug}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Not found'))))
      .then((data) => {
        if (active) setProject(data);
      })
      .catch(() => {
        if (active) {
          const fallback = portfolioProjects.find((p) => p.slug === slug) || null;
          setProject(fallback);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="projects-page">
        <div className="prj-state" role="status">
          Loading project details…
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="projects-page">
        <section className="prj-hero">
          <div className="prj-hero-inner">
            <div>
              <span className="prj-eyebrow prj-eyebrow-light">Unavailable</span>
              <h1>Project not found.</h1>
              <p className="prj-lede">The requested project may have been moved or archived.</p>
              <div className="prj-hero-actions">
                <Link className="prj-btn-light" to="/projects">
                  ← Back to projects
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="projects-page">
      <section className="prj-hero">
        <PageHeroBackdrop variant="projects" />
        <div className="prj-hero-inner">
          <div>
            <Link className="prj-back-link" to="/projects">
              ← Back to all projects
            </Link>
            <span className="prj-eyebrow prj-eyebrow-light">{project.category || 'Project'}</span>
            <h1>{project.title}</h1>
            <p className="prj-lede">{project.summary}</p>
            <div className="prj-hero-actions">
              <Link className="prj-btn-light" to="/quote">
                Request a similar build ↗
              </Link>
              <Link className="prj-btn-ghost" to="/case-studies">
                Read case studies
              </Link>
            </div>
          </div>

          {(project.image || PROJECT_IMAGE_BY_SLUG[project.slug]) && (
            <AnimatedPageVisual
              src={project.image || PROJECT_IMAGE_BY_SLUG[project.slug]}
              alt={project.title}
              variant="dark"
              topCard={{ icon: '✓', title: project.category || 'Shipped Build', subtitle: 'Production ready', pulse: true }}
              bottomCard={{ icon: 'bars', title: 'Full Ownership', subtitle: 'Clean architecture' }}
            />
          )}
        </div>
      </section>

      <section className="prj-section">
        <div className="prj-detail-grid">
          <article className="prj-detail-card">
            <span className="prj-eyebrow">01 · Challenge</span>
            <h2>The business problem</h2>
            <p>
              {project.challenge ||
                'Organizations needed a reliable, modern digital foundation to replace fragmented workflows and scale with confidence.'}
            </p>
          </article>

          <article className="prj-detail-card">
            <span className="prj-eyebrow">02 · Solution</span>
            <h2>How Sernite built it</h2>
            <p>
              {project.solution ||
                'Sernite aligned product strategy, accessible UI/UX design, and modular full-stack engineering around measurable outcomes.'}
            </p>
          </article>

          <article className="prj-detail-card">
            <span className="prj-eyebrow">03 · Outcome</span>
            <h2>Operational impact</h2>
            <p>
              {project.outcome ||
                'A secure, maintainable platform ready for daily operations and continued growth.'}
            </p>
          </article>
        </div>

        {(project.technologies || []).length > 0 && (
          <div className="prj-tech-panel">
            <div>
              <span className="prj-eyebrow">Technology Stack</span>
              <h3>Core tools &amp; frameworks</h3>
            </div>
            <div className="prj-tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
