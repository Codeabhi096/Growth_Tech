// Purpose: Provide an advanced, responsive Request a Quote page with a live 3D Business + Tech
// combo animation and structured project requirement form.
// Key dependencies: React, React Router, homePageData (10 services), QuotePage.css.
// State/Auth notes: Public quote request form; submits to POST /api/quotes with client validation.

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { homePageData } from '../../data/homePageData';
import './QuotePage.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const BUDGET_OPTIONS = ['$10k–$25k', '$25k–$50k', '$50k–$100k', '$100k+'];
const TIMELINE_OPTIONS = ['1–3 months', '3–6 months', '6–12 months', 'Flexible'];

export default function QuotePage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: homePageData.services[0].title,
    budget: BUDGET_OPTIONS[0],
    timeline: TIMELINE_OPTIONS[0],
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = 'Full name is required.';
    if (!form.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) errors.subject = 'Please add a short project title.';
    if (!form.message.trim() || form.message.trim().length < 15) {
      errors.message = 'Please describe your project goals (at least 15 characters).';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });
    if (!validate()) return;

    setStatus({ type: 'loading', message: 'Submitting your quote request…' });
    try {
      const response = await fetch(`${API}/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          service: form.service,
          budget: form.budget,
          timeline: form.timeline,
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message || 'Unable to submit quote request.');
      }

      setSubmittedSummary({
        service: form.service,
        budget: form.budget,
        timeline: form.timeline,
        subject: form.subject.trim(),
      });
      setStatus({
        type: 'success',
        message: data.message || 'Your quote request has been received. Our team will contact you shortly.',
      });
      setForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: homePageData.services[0].title,
        budget: BUDGET_OPTIONS[0],
        timeline: TIMELINE_OPTIONS[0],
        subject: '',
        message: '',
      });
    } catch (error) {
      const isNetworkError = error.message === 'Failed to fetch' || error.name === 'TypeError';
      setStatus({
        type: 'error',
        message: isNetworkError
          ? 'Unable to reach the server right now. Please try again shortly or email hello@sernite.com.'
          : error.message,
      });
    }
  };

  return (
    <main className="quote-page">
      <div className="quote-shell">
        {/* Left Panel: Live 3D Non-Tech + Tech Combo Visual & Process */}
        <section className="quote-visual" aria-label="How Sernite turns business goals into software">
          <div className="quote-visual-glow" aria-hidden="true" />

          <div className="quote-visual-head">
            <span className="quote-pill">Request a Quote</span>
            <h1>
              Turn your <em>idea</em> into a clear <em>plan.</em>
            </h1>
            <p className="quote-visual-lede">
              Share what you want to improve or launch. We translate your business goals into a smart, reliable digital solution—without the tech jargon.
            </p>
          </div>

          {/* Live 3D Layered Project Blueprint Animation (Business-Friendly, Smart & Modern) */}
          <div className="blueprint3d-stage" aria-hidden="true">
            <div className="blueprint3d-glow" />
            <div className="blueprint3d-stack">
              <div className="blueprint3d-layer blueprint3d-back">
                <span>03 · Ready to Launch</span>
                <strong>Scalable Growth</strong>
              </div>
              <div className="blueprint3d-layer blueprint3d-mid">
                <span>02 · Smart Roadmap</span>
                <strong>Design &amp; Delivery</strong>
              </div>
              <div className="blueprint3d-layer blueprint3d-front">
                <div className="blueprint3d-beam" />
                <span className="blueprint3d-badge">01 · Your Vision</span>
                <strong>Clear Business Outcomes</strong>
                <p>Faster workflows · Better customer experience · Predictable cost</p>
              </div>
            </div>
          </div>

          {/* Compact 3-Step Next Steps */}
          <div className="quote-steps">
            <h2>What happens next</h2>
            <ol>
              <li>
                <span>01</span>
                <div>
                  <strong>We review your goals</strong>
                  <p>Within one business day.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <strong>Quick discovery call</strong>
                  <p>Align on scope &amp; priorities.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <strong>Clear estimate</strong>
                  <p>Tailored roadmap &amp; timeline.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* Right Panel: Structured Quote Form */}
        <section className="quote-form-panel" aria-labelledby="quote-form-heading">
          <div className="quote-card">
            <div className="quote-card-head">
              <span className="quote-eyebrow">Project Brief</span>
              <h2 id="quote-form-heading">Tell us about your project</h2>
              <p>Your information is handled privately and used only to prepare your project estimate.</p>
            </div>

            {submittedSummary && status.type === 'success' ? (
              <div className="quote-confirmation" role="status">
                <div className="quote-confirm-badge">✓ Request Received</div>
                <h3>Thank you—your quote brief is with Sernite.</h3>
                <p>{status.message}</p>
                <dl className="quote-confirm-summary">
                  <div>
                    <dt>Project</dt>
                    <dd>{submittedSummary.subject}</dd>
                  </div>
                  <div>
                    <dt>Service</dt>
                    <dd>{submittedSummary.service}</dd>
                  </div>
                  <div>
                    <dt>Budget</dt>
                    <dd>{submittedSummary.budget}</dd>
                  </div>
                  <div>
                    <dt>Timeline</dt>
                    <dd>{submittedSummary.timeline}</dd>
                  </div>
                </dl>
                <div className="quote-confirm-actions">
                  <button
                    type="button"
                    className="quote-btn-primary"
                    onClick={() => {
                      setSubmittedSummary(null);
                      setStatus({ type: '', message: '' });
                    }}
                  >
                    Submit another request
                  </button>
                  <Link className="quote-btn-secondary" to="/services">
                    Explore services →
                  </Link>
                </div>
              </div>
            ) : (
              <form className="quote-form" onSubmit={handleSubmit} noValidate>
                <div className="quote-grid-2">
                  <div className={`quote-field${fieldErrors.name ? ' has-error' : ''}`}>
                    <label htmlFor="quote-name">Full name *</label>
                    <input
                      id="quote-name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange('name')}
                    />
                    {fieldErrors.name && <small className="quote-error">{fieldErrors.name}</small>}
                  </div>

                  <div className={`quote-field${fieldErrors.email ? ' has-error' : ''}`}>
                    <label htmlFor="quote-email">Work email *</label>
                    <input
                      id="quote-email"
                      type="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={handleChange('email')}
                    />
                    {fieldErrors.email && <small className="quote-error">{fieldErrors.email}</small>}
                  </div>
                </div>

                <div className="quote-grid-2">
                  <div className="quote-field">
                    <label htmlFor="quote-phone">Phone number</label>
                    <input
                      id="quote-phone"
                      type="tel"
                      placeholder="Optional"
                      value={form.phone}
                      onChange={handleChange('phone')}
                    />
                  </div>

                  <div className="quote-field">
                    <label htmlFor="quote-company">Company / Organization</label>
                    <input
                      id="quote-company"
                      type="text"
                      placeholder="Optional"
                      value={form.company}
                      onChange={handleChange('company')}
                    />
                  </div>
                </div>

                <div className="quote-field">
                  <label htmlFor="quote-service">Primary service interest *</label>
                  <select id="quote-service" value={form.service} onChange={handleChange('service')}>
                    {homePageData.services.map((service) => (
                      <option key={service.path} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="quote-field">
                  <span className="quote-chip-label">Estimated budget</span>
                  <div className="quote-chips" role="group" aria-label="Estimated budget">
                    {BUDGET_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={`quote-chip${form.budget === option ? ' is-active' : ''}`}
                        onClick={() => setForm((prev) => ({ ...prev, budget: option }))}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="quote-field">
                  <span className="quote-chip-label">Desired timeline</span>
                  <div className="quote-chips" role="group" aria-label="Desired timeline">
                    {TIMELINE_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={`quote-chip${form.timeline === option ? ' is-active' : ''}`}
                        onClick={() => setForm((prev) => ({ ...prev, timeline: option }))}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`quote-field${fieldErrors.subject ? ' has-error' : ''}`}>
                  <label htmlFor="quote-subject">Project title *</label>
                  <input
                    id="quote-subject"
                    type="text"
                    placeholder="e.g., Customer web portal & mobile app"
                    value={form.subject}
                    onChange={handleChange('subject')}
                  />
                  {fieldErrors.subject && <small className="quote-error">{fieldErrors.subject}</small>}
                </div>

                <div className={`quote-field${fieldErrors.message ? ' has-error' : ''}`}>
                  <div className="quote-label-row">
                    <label htmlFor="quote-message">Project description &amp; goals *</label>
                    <small>{form.message.length} chars</small>
                  </div>
                  <textarea
                    id="quote-message"
                    rows="3"
                    placeholder="Describe what you want to achieve, who will use it, and any key features."
                    value={form.message}
                    onChange={handleChange('message')}
                  />
                  {fieldErrors.message && <small className="quote-error">{fieldErrors.message}</small>}
                </div>

                <button
                  type="submit"
                  className="quote-btn-primary quote-submit"
                  disabled={status.type === 'loading'}
                >
                  {status.type === 'loading' ? 'Sending quote request…' : 'Send quote request ↗'}
                </button>

                {status.type === 'error' && (
                  <p className="quote-status-error" role="alert">
                    {status.message}
                  </p>
                )}

                <p className="quote-privacy-note">
                  Need a quick conversation first? <Link to="/contact">Contact us directly →</Link>
                </p>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
