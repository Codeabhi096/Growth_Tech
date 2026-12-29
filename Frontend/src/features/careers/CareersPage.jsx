// Purpose: Render Sernite's Careers page with department filters, benefits,
// hiring process, and an interactive role application form (local Phase 1 flow).
// Key dependencies: careersData.js, react-router-dom.
// State/Auth notes: Submissions are stored in local component state only during Phase 1.

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import OtpVerifyRow from '../../components/ui/OtpVerifyRow';
import AnimatedPageVisual from '../../components/ui/AnimatedPageVisual';
import {
  careerBenefits,
  careerDepartments,
  careerOpenings,
  hiringSteps
} from '../../data/careersData';
import './CareersPage.css';

import { API_URL } from '../../config/api';

const API = API_URL;

const initialForm = {
  name: '',
  email: '',
  phone: '',
  portfolioUrl: '',
  coverLetter: '',
  resumeFile: null,
  resumeName: ''
};

export default function CareersPage() {
  const [roles, setRoles] = useState(careerOpenings);
  const [department, setDepartment] = useState('All');
  const [selectedId, setSelectedId] = useState(careerOpenings[0]?.id || null);
  const [form, setForm] = useState(initialForm);
  const [emailVerificationToken, setEmailVerificationToken] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRole, setSubmittedRole] = useState(null);

  useEffect(() => {
    let active = true;
    fetch(`${API}/careers`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed'))))
      .then((data) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        const normalized = data.map((item) => {
          const localMatch = careerOpenings.find(
            (c) => c.title.toLowerCase() === item.title?.toLowerCase()
          );
          return {
            ...item,
            id: item._id,
            experience: item.experience || localMatch?.experience || '2–5 years',
            summary: item.description || localMatch?.summary || '',
            responsibilities:
              localMatch?.responsibilities || [
                'Collaborate across engineering, design, and product delivery.',
                'Ship clean, maintainable, and well-tested solutions.',
              ],
            requirements:
              Array.isArray(item.requirements) && item.requirements.length > 0
                ? item.requirements
                : localMatch?.requirements || [],
          };
        });
        setRoles(normalized);
        setSelectedId(normalized[0]?.id || null);
      })
      .catch(() => {
        if (active) setRoles(careerOpenings);
      });
    return () => {
      active = false;
    };
  }, []);

  const departments = useMemo(() => {
    const set = new Set(['All', ...careerDepartments.filter((d) => d !== 'All')]);
    roles.forEach((r) => {
      if (r.department) set.add(r.department);
    });
    return Array.from(set);
  }, [roles]);

  const filteredRoles = useMemo(() => {
    if (department === 'All') return roles;
    return roles.filter((role) => role.department === department);
  }, [roles, department]);

  const selectedRole =
    filteredRoles.find((r) => r.id === selectedId) ||
    filteredRoles[0] ||
    null;

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setForm((prev) => ({
      ...prev,
      resumeFile: file,
      resumeName: file ? file.name : ''
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedRole) return;
    if (!form.name.trim() || !form.email.trim()) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!emailVerificationToken) {
      setError('Please verify your email address via OTP before submitting.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      if (selectedRole._id) {
        const body = new FormData();
        body.append('name', form.name.trim());
        body.append('email', form.email.trim());
        if (form.phone.trim()) body.append('phone', form.phone.trim());
        body.append('emailVerificationToken', emailVerificationToken);
        const notes = [
          form.portfolioUrl.trim() ? `Portfolio: ${form.portfolioUrl.trim()}` : '',
          form.coverLetter.trim(),
        ]
          .filter(Boolean)
          .join('\n\n');
        if (notes) body.append('coverLetter', notes);
        if (form.resumeFile) body.append('resume', form.resumeFile);

        const token = localStorage.getItem('sernite_token');
        const res = await fetch(`${API}/careers/${selectedRole._id}/apply`, {
          method: 'POST',
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
          body,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || 'Unable to submit application.');
      }

      setSubmittedRole({
        title: selectedRole.title,
        name: form.name.trim(),
        email: form.email.trim()
      });
      setForm(initialForm);
    } catch (err) {
      setError(err.message || 'Unable to submit application right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="careers-page">
      {/* Hero */}
      <section className="cr-hero">
        <img
          className="cr-hero-video"
          src="/media/home/home-planning.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
          aria-hidden="true"
        />
        <div className="cr-hero-overlay" aria-hidden="true" />
        <div className="cr-hero-inner">
          <div>
            <span className="cr-eyebrow cr-eyebrow-light">Careers at Sernite</span>
            <h1>
              Do meaningful work with <em>thoughtful</em> builders.
            </h1>
            <p className="cr-lede">
              Join a calm, accountable team of engineers, designers, and delivery leads building durable digital products for modern organizations.
            </p>
            <div className="cr-hero-actions">
              <a className="cr-btn-light" href="#open-roles">
                Explore open roles ({roles.length})
              </a>
              <Link className="cr-btn-ghost" to="/about">
                About our culture
              </Link>
            </div>
          </div>
          <AnimatedPageVisual
            src="/media/pages/careers-hero.jpg"
            alt="Two smiling engineers collaborating at a sunlit ergonomic studio desk"
            variant="dark"
            topCard={{ icon: '✓', title: 'Remote-First Team', subtitle: 'Calm sprint cycles', pulse: true }}
            bottomCard={{ icon: 'bars', title: `${roles.length} Open Roles`, subtitle: 'Direct ownership' }}
          />
        </div>
      </section>

      {/* Benefits */}
      <section className="cr-section cr-benefits">
        <div className="cr-section-head">
          <div>
            <span className="cr-eyebrow">Why Sernite</span>
            <h2>Built for focused, sustainable work</h2>
          </div>
          <p>We care about clean code, clear communication, and giving people the autonomy to do their best craft.</p>
        </div>
        <div className="cr-benefits-grid">
          {careerBenefits.map((benefit) => (
            <article className="cr-benefit-card" key={benefit.code}>
              <span>{benefit.code}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Open Roles + Application Panel */}
      <section className="cr-section cr-roles-section" id="open-roles">
        <div className="cr-roles-head">
          <div>
            <span className="cr-eyebrow">Open Positions</span>
            <h2>Current opportunities</h2>
          </div>
          <div className="cr-filters" role="tablist" aria-label="Filter roles by department">
            {departments.map((dept) => (
              <button
                key={dept}
                type="button"
                role="tab"
                aria-selected={department === dept}
                className={`cr-filter-pill ${department === dept ? 'is-active' : ''}`}
                onClick={() => {
                  setDepartment(dept);
                  setSubmittedRole(null);
                  setError('');
                }}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        <div className="cr-layout">
          <div className="cr-role-list">
            {filteredRoles.map((role) => {
              const isSelected = selectedRole?.id === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  className={`cr-role-card ${isSelected ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedId(role.id);
                    setSubmittedRole(null);
                    setError('');
                  }}
                >
                  <div className="cr-role-top">
                    <span className="cr-dept-tag">{role.department}</span>
                    <span className="cr-exp">{role.experience}</span>
                  </div>
                  <h3>{role.title}</h3>
                  <p className="cr-role-meta">
                    {role.location} · {role.type}
                  </p>
                  <p className="cr-role-summary">{role.summary}</p>
                  <span className="cr-role-cta">
                    {isSelected ? 'Viewing details' : 'View & apply →'}
                  </span>
                </button>
              );
            })}
          </div>

          <aside className="cr-apply-panel">
            {selectedRole ? (
              <>
                <span className="cr-eyebrow">{selectedRole.department}</span>
                <h3>{selectedRole.title}</h3>
                <p className="cr-panel-meta">
                  {selectedRole.location} · {selectedRole.type} · {selectedRole.experience}
                </p>

                <div className="cr-panel-block">
                  <h4>What you will do</h4>
                  <ul>
                    {selectedRole.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="cr-panel-block">
                  <h4>What we look for</h4>
                  <ul>
                    {selectedRole.requirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="cr-divider" />

                {submittedRole ? (
                  <div className="cr-success" role="status">
                    <span className="cr-success-badge">Application received</span>
                    <h4>Thank you, {submittedRole.name}</h4>
                    <p>
                      Your application for <strong>{submittedRole.title}</strong> has been submitted successfully. We will follow up at <strong>{submittedRole.email}</strong>.
                    </p>
                  </div>
                ) : (
                  <form className="cr-form" onSubmit={handleSubmit} noValidate>
                    <h4>Apply for this role</h4>
                    <div className="cr-field-row">
                      <label>
                        Full name *
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          required
                        />
                      </label>
                      <label>
                        Email address *
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          required
                        />
                        <OtpVerifyRow
                          channel="email"
                          target={form.email}
                          purpose="apply"
                          verifiedToken={emailVerificationToken}
                          onVerified={setEmailVerificationToken}
                        />
                      </label>
                    </div>
                    <div className="cr-field-row">
                      <label>
                        Phone
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 / +1 ..."
                        />
                      </label>
                      <label>
                        Portfolio / LinkedIn URL
                        <input
                          type="url"
                          value={form.portfolioUrl}
                          onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                          placeholder="https://"
                        />
                      </label>
                    </div>
                    <label>
                      Resume (PDF, DOC, DOCX)
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                      />
                      {form.resumeName && (
                        <small className="cr-file-note">Attached: {form.resumeName}</small>
                      )}
                    </label>
                    <label>
                      Short note / cover letter
                      <textarea
                        rows="4"
                        value={form.coverLetter}
                        onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
                        placeholder="Tell us about a project you are proud of."
                      />
                    </label>
                    {error && <p className="cr-error" role="alert">{error}</p>}
                    <button type="submit" className="cr-btn-primary cr-submit-btn" disabled={submitting}>
                      {submitting ? 'Submitting application…' : 'Submit application ↗'}
                    </button>
                  </form>
                )}
              </>
            ) : (
              <p>Select an open role on the left to view full details and apply.</p>
            )}
          </aside>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="cr-section cr-process">
        <div className="cr-section-head">
          <div>
            <span className="cr-eyebrow cr-eyebrow-light">How we hire</span>
            <h2>A clear, respectful process</h2>
          </div>
          <p>No endless hoops or surprise assignments. Here is what to expect after you apply.</p>
        </div>
        <div className="cr-steps-grid">
          {hiringSteps.map((item) => (
            <div className="cr-step-card" key={item.step}>
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
