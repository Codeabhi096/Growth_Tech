// Purpose: Render Page 23 (Testimonials) with a featured quote carousel and client feedback
// cards fetched from GET /api/testimonials (with clean local fallback).
// Key dependencies: React, React Router, TestimonialsPage.css.
// State/Auth notes: Public page; reflects admin-managed testimonials when backend is running.

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './TestimonialsPage.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const FALLBACK_TESTIMONIALS = [
  {
    _id: 't-1',
    quote:
      'Sernite turned a complex roadmap into a clear, dependable product. Their team worked as an extension of ours from discovery through launch.',
    name: 'Maya Chen',
    role: 'Chief Operating Officer',
    company: 'Atlas Retail Group',
  },
  {
    _id: 't-2',
    quote:
      'We improved delivery speed and operational visibility within the first quarter. Our dispatch and finance teams finally work from one source of truth.',
    name: 'Daniel Okafor',
    role: 'Operations Director',
    company: 'Pulse Systems',
  },
  {
    _id: 't-3',
    quote:
      'Their UI/UX discipline made a huge difference for our patients. Appointment booking and digital intake became simple on every phone.',
    name: 'Dr. Priya Nair',
    role: 'Clinical Operations Lead',
    company: 'CareBridge Clinics',
  },
  {
    _id: 't-4',
    quote:
      'The cloud migration went smoothly with zero unplanned downtime. Having repeatable CI/CD pipelines gave our engineers real confidence.',
    name: 'Lucas Vance',
    role: 'VP of Engineering',
    company: 'Meridian Logistics',
  },
];

export default function TestimonialsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let active = true;
    fetch(`${API}/testimonials`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed'))))
      .then((data) => {
        if (active) {
          setItems(Array.isArray(data) && data.length > 0 ? data : FALLBACK_TESTIMONIALS);
        }
      })
      .catch(() => {
        if (active) setItems(FALLBACK_TESTIMONIALS);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const activeItem = items[activeIndex] || items[0] || null;

  return (
    <main className="testimonials-page">
      <section className="tst-hero">
        <div className="tst-hero-inner">
          <div>
            <span className="tst-eyebrow tst-eyebrow-light">Client Perspectives</span>
            <h1>
              Trust built through <em>dependable</em> delivery.
            </h1>
            <p className="tst-lede">
              What product, operations, and engineering leaders say about partnering with Sernite across strategy, design, and full-stack delivery.
            </p>
            <div className="tst-hero-actions">
              <Link className="tst-btn-light" to="/quote">
                Start your project ↗
              </Link>
              <Link className="tst-btn-ghost" to="/case-studies">
                Read case studies
              </Link>
            </div>
          </div>

          {activeItem && (
            <div className="tst-spotlight-card" aria-live="polite">
              <span className="tst-quote-mark" aria-hidden="true">“</span>
              <p className="tst-spotlight-quote">{activeItem.quote}</p>
              <div className="tst-spotlight-foot">
                <div>
                  <strong>{activeItem.name}</strong>
                  <span>{[activeItem.role, activeItem.company].filter(Boolean).join(', ')}</span>
                </div>
                {items.length > 1 && (
                  <div className="tst-carousel-controls">
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={() =>
                        setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
                      }
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
                    >
                      →
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="tst-section">
        <div className="tst-head">
          <div>
            <span className="tst-eyebrow">Verified Feedback</span>
            <h2>Partner experiences</h2>
          </div>
          <p>
            Every engagement starts with clear expectations and ends with software teams can rely on.
          </p>
        </div>

        {loading ? (
          <div className="tst-state" role="status">
            Loading testimonials…
          </div>
        ) : (
          <div className="tst-grid">
            {items.map((item, idx) => (
              <article className="tst-card" key={item._id || idx}>
                <span className="tst-card-mark" aria-hidden="true">“</span>
                <p className="tst-card-quote">{item.quote}</p>
                <footer className="tst-card-foot">
                  <div className="tst-avatar">
                    {item.name
                      ?.split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('') || 'C'}
                  </div>
                  <div>
                    <strong>{item.name}</strong>
                    <span>{[item.role, item.company].filter(Boolean).join(', ')}</span>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="tst-cta">
        <div className="tst-cta-inner">
          <div>
            <span className="tst-eyebrow tst-eyebrow-light">Ready to partner?</span>
            <h2>Let’s build something your team can rely on.</h2>
            <p>Tell us about your project goals and we will map out a practical next step.</p>
          </div>
          <div className="tst-cta-actions">
            <Link className="tst-btn-light" to="/quote">
              Request a quote ↗
            </Link>
            <Link className="tst-btn-ghost" to="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
