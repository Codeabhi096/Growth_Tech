// Purpose: Provide a B2B startup-grade Contact Us page with intent-based routing,
// industry selection, explicit SLA reassurance, and working inquiry submission.
// Key dependencies: React, React Router, homePageData (industries), ContactPage.css.
// State/Auth notes: Public contact inquiry form; submits to POST /api/contact with validation.

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { homePageData } from '../../data/homePageData';
import './ContactPage.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const INDUSTRY_OPTIONS = [
  ...homePageData.industries.map((item) => item.name),
  'SaaS & Technology',
  'Other',
];

export default function ContactPage() {
  const [intent, setIntent] = useState('solutions');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    industry: INDUSTRY_OPTIONS[0],
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('hello@sernite.com').catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = 'Full name is required.';
    if (!form.email.trim()) {
      errors.email = 'Work email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) errors.subject = 'Subject is required.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      errors.message = 'Please share a few details (at least 10 characters).';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });
    if (!validate()) return;

    const routedSubject =
      intent === 'solutions'
        ? `[${form.industry}] ${form.subject.trim()}`
        : `[Support] ${form.subject.trim()}`;

    setStatus({ type: 'loading', message: 'Sending your message…' });
    try {
      const response = await fetch(`${API}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          subject: routedSubject,
          message: form.message.trim(),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message || 'Unable to send your inquiry.');
      }

      setStatus({
        type: 'success',
        message:
          data.message ||
          'Your message has been routed to our team. A specialist will reply within 1 business day.',
      });
      setForm({
        name: '',
        email: '',
        phone: '',
        industry: INDUSTRY_OPTIONS[0],
        subject: '',
        message: '',
      });
    } catch (error) {
      const isNetworkError = error.message === 'Failed to fetch' || error.name === 'TypeError';
      setStatus({
        type: 'error',
        message: isNetworkError
          ? 'Unable to reach the server right now. You can also email us directly at hello@sernite.com.'
          : error.message,
      });
    }
  };

  return (
    <main className="contact-page">
      <div className="contact-shell">
        {/* Left Gradient Panel */}
        <section className="contact-visual" aria-label="Sernite contact channels">
          <div className="contact-glow contact-glow-a" aria-hidden="true" />
          <div className="contact-glow contact-glow-b" aria-hidden="true" />

          <div className="contact-visual-head">
            <span className="contact-pill">Contact Sernite</span>
            <h1>
              Let&apos;s start a <em>conversation.</em>
            </h1>
            <p className="contact-lede">
              Connect directly with our solutions team—no automated queues, just clear answers tailored to your industry.
            </p>
          </div>

          {/* Live 3D Communication Hub Visual */}
          <div className="hub3d-stage" aria-hidden="true">
            <div className="hub3d-ring hub3d-ring-1" />
            <div className="hub3d-ring hub3d-ring-2" />
            <div className="hub3d-card">
              <div className="hub3d-status">
                <span className="hub3d-dot" />
                <span>Direct Specialist Routing</span>
              </div>
              <strong>1 Business Day SLA</strong>
              <p>Every inquiry is reviewed by a dedicated solutions lead in your sector.</p>
            </div>
          </div>

          {/* Direct Communication Channels */}
          <div className="contact-channels">
            <div className="contact-channel-item">
              <div>
                <span>Direct Email</span>
                <a href="mailto:hello@sernite.com">hello@sernite.com</a>
              </div>
              <button type="button" className="contact-copy-btn" onClick={handleCopyEmail}>
                {copiedEmail ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
            <div className="contact-channel-item">
              <div>
                <span>Phone · Mon–Fri, 9am–6pm EST</span>
                <a href="tel:+18005550190">+1 (800) 555-0190</a>
              </div>
            </div>
            <div className="contact-channel-item">
              <div>
                <span>Global Coverage</span>
                <strong>Remote-first · Serving clients worldwide</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Right Inquiry Form Panel */}
        <section className="contact-form-panel" aria-labelledby="contact-heading">
          <div className="contact-card">
            <div className="contact-card-head">
              <span className="contact-eyebrow">Connect With Us</span>
              <h2 id="contact-heading">How can we help your team?</h2>
              <p>Choose your inquiry path so we can route you to the right specialist immediately.</p>
            </div>

            {status.type === 'success' ? (
              <div className="contact-success-box" role="status">
                <div className="contact-success-badge">✓ Message Routed</div>
                <h3>Thank you for reaching out to Sernite.</h3>
                <p>{status.message}</p>
                <div className="contact-success-actions">
                  <button
                    type="button"
                    className="contact-btn-primary"
                    onClick={() => setStatus({ type: '', message: '' })}
                  >
                    Send another message
                  </button>
                  <Link className="contact-btn-outline" to="/quote">
                    Request a project quote →
                  </Link>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                {/* Intent-Based Routing ("The Two Doors" Pattern) */}
                <div className="contact-intent-tabs" role="tablist" aria-label="Inquiry intent">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={intent === 'solutions'}
                    className={`contact-intent-tab${intent === 'solutions' ? ' is-active' : ''}`}
                    onClick={() => setIntent('solutions')}
                  >
                    Discuss a Solution
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={intent === 'support'}
                    className={`contact-intent-tab${intent === 'support' ? ' is-active' : ''}`}
                    onClick={() => setIntent('support')}
                  >
                    Support &amp; General
                  </button>
                </div>

                <div className="contact-grid-2">
                  <div className={`contact-field${fieldErrors.name ? ' has-error' : ''}`}>
                    <label htmlFor="contact-name">Full name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange('name')}
                    />
                    {fieldErrors.name && <small className="contact-error">{fieldErrors.name}</small>}
                  </div>

                  <div className={`contact-field${fieldErrors.email ? ' has-error' : ''}`}>
                    <label htmlFor="contact-email">Work email *</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={handleChange('email')}
                    />
                    {fieldErrors.email && <small className="contact-error">{fieldErrors.email}</small>}
                  </div>
                </div>

                <div className="contact-grid-2">
                  {intent === 'solutions' ? (
                    <div className="contact-field">
                      <label htmlFor="contact-industry">Industry / Sector</label>
                      <select
                        id="contact-industry"
                        value={form.industry}
                        onChange={handleChange('industry')}
                      >
                        {INDUSTRY_OPTIONS.map((ind) => (
                          <option key={ind} value={ind}>
                            {ind}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div className="contact-field">
                      <label htmlFor="contact-phone">Phone number</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="Optional"
                        value={form.phone}
                        onChange={handleChange('phone')}
                      />
                    </div>
                  )}

                  <div className={`contact-field${fieldErrors.subject ? ' has-error' : ''}`}>
                    <label htmlFor="contact-subject">Subject *</label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder={
                        intent === 'solutions'
                          ? 'e.g., Modernize our customer portal'
                          : 'e.g., Question about an existing project'
                      }
                      value={form.subject}
                      onChange={handleChange('subject')}
                    />
                    {fieldErrors.subject && <small className="contact-error">{fieldErrors.subject}</small>}
                  </div>
                </div>

                <div className={`contact-field${fieldErrors.message ? ' has-error' : ''}`}>
                  <div className="contact-label-row">
                    <label htmlFor="contact-message">How can we help? *</label>
                    <small>{form.message.length} chars</small>
                  </div>
                  <textarea
                    id="contact-message"
                    rows="3"
                    placeholder={
                      intent === 'solutions'
                        ? 'Share your goals, timeline, or challenges in your industry...'
                        : 'Tell us how our team can assist you...'
                    }
                    value={form.message}
                    onChange={handleChange('message')}
                  />
                  {fieldErrors.message && <small className="contact-error">{fieldErrors.message}</small>}
                </div>

                <button
                  type="submit"
                  className="contact-btn-primary contact-submit"
                  disabled={status.type === 'loading'}
                >
                  {status.type === 'loading' ? 'Sending message…' : 'Send message ↗'}
                </button>

                {status.type === 'error' && (
                  <p className="contact-status-error" role="alert">
                    {status.message}
                  </p>
                )}

                <p className="contact-sla-note">
                  We typically reply within 1 business day · NDA available upon request ·{' '}
                  <Link to="/quote">Request a full quote →</Link>
                </p>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
