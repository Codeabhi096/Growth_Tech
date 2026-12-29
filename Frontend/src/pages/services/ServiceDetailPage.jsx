// Purpose: Render Pages 6–15 (all 10 individual Sernite technology service pages) with unique content, unique online imagery, tailored workflows, related projects, and quote/contact CTAs.
// Key dependencies: React, react-router-dom, servicePagesData.js, ServiceDetailPage.css.
// Affects: Replaces the legacy inline ServiceDetail component for all 10 service routes in Frontend/src/App.jsx.

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { servicePagesData } from '../../data/servicePagesData';
import AnimatedPageVisual from '../../components/ui/AnimatedPageVisual';
import PageHeroBackdrop from '../../components/ui/PageHeroBackdrop';
import './ServiceDetailPage.css';

export default function ServiceDetailPage() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\//, '');
  const service = servicePagesData[slug];

  if (!service) {
    return (
      <main className="sd-page">
        <section className="sd-hero">
          <div className="sd-hero-inner">
            <div>
              <span className="sd-eyebrow sd-eyebrow-light">Service Unavailable</span>
              <h1>Service page not found.</h1>
              <p className="sd-lede">Explore our full directory of ten specialized technology services.</p>
              <div className="sd-hero-actions">
                <Link className="sd-btn-light" to="/services">View all services →</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="sd-page">
      {/* Hero Section */}
      <section className="sd-hero" aria-labelledby="sd-title">
        <PageHeroBackdrop variant="service-detail" seed={slug} />
        <div className="sd-hero-inner">
          <div className="sd-hero-copy">
            <Link className="sd-back-link" to="/services">
              ← All Services
            </Link>
            <span className="sd-eyebrow sd-eyebrow-light">
              {service.code} · {service.eyebrow}
            </span>
            <h1 id="sd-title">{service.title}</h1>
            <p className="sd-lede">{service.summary}</p>
            <div className="sd-hero-actions">
              <Link className="sd-btn-light" to="/quote">
                Request a quote <span aria-hidden="true">↗</span>
              </Link>
              <Link className="sd-btn-ghost" to="/contact">
                Contact our team
              </Link>
            </div>
          </div>

          <AnimatedPageVisual
            src={service.image}
            alt={service.imageAlt}
            variant="dark"
            topCard={{ icon: '✓', title: service.title, subtitle: `${service.code} Practice`, pulse: true }}
            bottomCard={{ icon: 'bars', title: 'Senior Engineering', subtitle: '100% IP ownership' }}
          />
        </div>
      </section>

      {/* Business Problem Solved */}
      <section className="sd-section sd-problem">
        <div className="sd-container sd-problem-grid">
          <div>
            <span className="sd-eyebrow">The Business Problem</span>
            <h2>{service.problemTitle}</h2>
          </div>
          <p className="sd-problem-text">{service.problemText}</p>
        </div>
      </section>

      {/* Core Offerings / Features */}
      <section className="sd-section sd-offerings">
        <div className="sd-container">
          <div className="sd-section-head">
            <div>
              <span className="sd-eyebrow">What We Deliver</span>
              <h2>Focused capabilities built for practical outcomes.</h2>
            </div>
          </div>

          <div className="sd-offerings-grid">
            {service.offerings.map((item, idx) => (
              <article className="sd-offering-card" key={item.title}>
                <span className="sd-card-num">{String(idx + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables, Benefits & Tech Stack */}
      <section className="sd-section sd-details">
        <div className="sd-container sd-details-grid">
          <div className="sd-details-main">
            <div>
              <span className="sd-eyebrow">Key Deliverables</span>
              <ul className="sd-check-list">
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <span className="sd-check-icon" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="sd-eyebrow">Business Benefits</span>
              <ul className="sd-benefit-list">
                {service.benefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="sd-tech-card" aria-label="Technologies and tools used">
            <span className="sd-eyebrow sd-eyebrow-light">Technologies &amp; Tools</span>
            <h3>Modern stack chosen for reliability.</h3>
            <div className="sd-tech-tags">
              {service.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* Tailored 4-Step Workflow */}
      <section className="sd-section sd-workflow">
        <div className="sd-container">
          <div className="sd-section-head">
            <div>
              <span className="sd-eyebrow">Our Process</span>
              <h2>A clear path from discovery to production.</h2>
            </div>
          </div>

          <div className="sd-workflow-grid">
            {service.workflow.map((phase) => (
              <article className="sd-workflow-card" key={phase.step}>
                <span className="sd-workflow-step">{phase.step}</span>
                <h3>{phase.title}</h3>
                <p>{phase.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Projects & Related Services */}
      <section className="sd-section sd-related">
        <div className="sd-container sd-related-grid">
          <div>
            <span className="sd-eyebrow">Related Work</span>
            <h2>See this capability in action.</h2>
            <div className="sd-related-cards">
              {service.relatedProjects.map((project) => (
                <Link className="sd-related-card" to={`/projects/${project.slug}`} key={project.slug}>
                  <small>{project.category}</small>
                  <strong>{project.title}</strong>
                  <span>View project →</span>
                </Link>
              ))}
              <Link className="sd-related-card is-secondary" to="/case-studies">
                <small>Deep Dives</small>
                <strong>Explore all case studies</strong>
                <span>Read case studies →</span>
              </Link>
            </div>
          </div>

          <div>
            <span className="sd-eyebrow">Related Services</span>
            <h2>Pair with complementary expertise.</h2>
            <div className="sd-related-links">
              {service.relatedServices.map((rel) => (
                <Link className="sd-related-link" to={rel.path} key={rel.path}>
                  <span>{rel.label}</span>
                  <b aria-hidden="true">→</b>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="sd-cta">
        <div className="sd-container sd-cta-inner">
          <div>
            <span className="sd-eyebrow sd-eyebrow-light">Ready to move forward?</span>
            <h2>Let&apos;s plan your {service.eyebrow.toLowerCase().replace(/ services$/, '')} project.</h2>
            <p>Share your goals and timeline. Our team will recommend a clear, practical starting point.</p>
          </div>
          <div className="sd-cta-actions">
            <Link className="sd-btn-light" to="/quote">Request a quote ↗</Link>
            <Link className="sd-btn-ghost" to="/contact">Contact us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
