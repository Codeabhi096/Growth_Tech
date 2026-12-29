// Purpose: Provide a responsive, animated, production-level User Registration page for Sernite.
// Key dependencies: React, React Router, SignInPage.css, RegisterPage.css.
// State/Auth notes: Validates fields and password strength on client; calls /api/auth/register.

import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import OtpVerifyRow from '../../components/ui/OtpVerifyRow';
import GoogleSignInButton from '../../components/ui/GoogleSignInButton';
import PageHeroBackdrop from '../../components/ui/PageHeroBackdrop';
import './SignInPage.css';
import './RegisterPage.css';

import { API_URL } from '../../config/api';

const API = API_URL;

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [emailVerificationToken, setEmailVerificationToken] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });

  const passwordChecks = useMemo(() => {
    const pw = form.password;
    return {
      length: pw.length >= 8,
      upper: /[A-Z]/.test(pw),
      numberOrSymbol: /[0-9!@#$%^&*(),.?":{}|<>_\-+=]/.test(pw),
    };
  }, [form.password]);

  const strengthScore = Object.values(passwordChecks).filter(Boolean).length;
  const strengthLabel =
    !form.password ? '' : strengthScore <= 1 ? 'Weak' : strengthScore === 2 ? 'Fair' : 'Strong';

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!form.name.trim()) {
      errors.name = 'Full name is required.';
    }
    const trimmedEmail = form.email.trim();
    if (!trimmedEmail) {
      errors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    } else if (!emailVerificationToken) {
      errors.email = 'Please verify your email address with OTP.';
    }
    if (!form.password) {
      errors.password = 'Password is required.';
    } else if (form.password.length < 8) {
      errors.password = 'Password must be at least 8 characters.';
    }
    if (form.confirmPassword !== form.password) {
      errors.confirmPassword = 'Passwords do not match.';
    }
    if (!acceptedTerms) {
      errors.terms = 'Please accept the account terms to continue.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });
    if (!validateForm()) return;

    setStatus({ type: 'loading', message: 'Creating your account…' });
    try {
      const response = await fetch(`${API}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          phone: form.phone.trim(),
          password: form.password,
          emailVerificationToken,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message || 'Registration failed. Please check your details.');
      }

      localStorage.setItem('sernite_token', data.token);
      localStorage.setItem('sernite_user', JSON.stringify(data.user));
      window.dispatchEvent(new Event('storage'));
      setStatus({ type: 'success', message: 'Account created successfully! Redirecting to your dashboard…' });
      setTimeout(() => {
        navigate(data.user?.role === 'admin' ? '/admin' : '/dashboard');
      }, 600);
    } catch (error) {
      const isNetworkError = error.message === 'Failed to fetch' || error.name === 'TypeError';
      setStatus({
        type: 'error',
        message: isNetworkError
          ? 'Unable to reach the registration server right now. Please try again shortly.'
          : error.message,
      });
    }
  };

  return (
    <main className="signin-page">
      <div className="signin-shell">
        {/* Left Brand & 3D Security Vault Cube Panel */}
        <section className="signin-visual" aria-label="Sernite account onboarding">
          <PageHeroBackdrop variant="register" />
          <div className="signin-visual-glow" aria-hidden="true" />

          <div className="signin-visual-top">
            <span className="signin-pill">New Account Onboarding</span>
            <h1>
              Start building with <em>Sernite.</em>
            </h1>
            <p className="signin-visual-lede">
              Create your personal workspace in seconds to request custom quotes, submit project briefs, and monitor every milestone.
            </p>
          </div>

          {/* Live 3D Security Vault Cube Animation (Distinct from Sign In) */}
          <div className="vault3d-stage" aria-hidden="true">
            <div className="vault3d-ring" />
            <div className="vault3d-cube">
              <div className="vault3d-face vault3d-front"><span>KEY</span></div>
              <div className="vault3d-face vault3d-back"><span>HASH</span></div>
              <div className="vault3d-face vault3d-right"><span>AUTH</span></div>
              <div className="vault3d-face vault3d-left"><span>256</span></div>
              <div className="vault3d-face vault3d-top"><span>S</span></div>
              <div className="vault3d-face vault3d-bottom" />
            </div>
            <div className="vault3d-tag vault3d-tag-1">Hashed Credentials</div>
            <div className="vault3d-tag vault3d-tag-2">Validated Inputs</div>
            <div className="vault3d-tag vault3d-tag-3">Private Dashboard</div>
          </div>

          <div className="signin-visual-foot">
            <span>Hashed Passwords</span>
            <span>Private Account</span>
            <span>Instant Onboarding</span>
          </div>
        </section>

        {/* Right Registration Form Panel */}
        <section className="signin-form-panel" aria-labelledby="register-heading">
          <div className="signin-card register-card">
            <div className="signin-card-head">
              <span className="signin-eyebrow">Get Started</span>
              <h2 id="register-heading">Create your account</h2>
              <p>Fill in your details below to register with Sernite.</p>
            </div>

            <form className="signin-form" onSubmit={handleSubmit} noValidate>
              <div className={`signin-field${fieldErrors.name ? ' has-error' : ''}`}>
                <label htmlFor="reg-name">Full name *</label>
                <div className="signin-input-wrap">
                  <span className="signin-input-icon" aria-hidden="true">Aa</span>
                  <input
                    id="reg-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(fieldErrors.name)}
                  />
                </div>
                {fieldErrors.name && <small className="signin-field-error">{fieldErrors.name}</small>}
              </div>

              <div className={`signin-field${fieldErrors.email ? ' has-error' : ''}`}>
                <label htmlFor="reg-email">Email address *</label>
                <div className="signin-input-wrap">
                  <span className="signin-input-icon" aria-hidden="true">@</span>
                  <input
                    id="reg-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(fieldErrors.email)}
                  />
                </div>
                <OtpVerifyRow
                  channel="email"
                  target={form.email}
                  purpose="register"
                  verifiedToken={emailVerificationToken}
                  onVerified={setEmailVerificationToken}
                />
                {fieldErrors.email && <small className="signin-field-error">{fieldErrors.email}</small>}
              </div>

              <div className="register-row">
                <div className="signin-field">
                  <label htmlFor="reg-company">Company</label>
                  <div className="signin-input-wrap">
                    <span className="signin-input-icon" aria-hidden="true">#</span>
                    <input
                      id="reg-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Optional"
                      value={form.company}
                      onChange={handleChange('company')}
                    />
                  </div>
                </div>

                <div className="signin-field">
                  <label htmlFor="reg-phone">Phone</label>
                  <div className="signin-input-wrap">
                    <span className="signin-input-icon" aria-hidden="true">+</span>
                    <input
                      id="reg-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="Optional"
                      value={form.phone}
                      onChange={handleChange('phone')}
                    />
                  </div>
                </div>
              </div>

              <div className={`signin-field${fieldErrors.password ? ' has-error' : ''}`}>
                <label htmlFor="reg-password">Password *</label>
                <div className="signin-input-wrap">
                  <span className="signin-input-icon" aria-hidden="true">••</span>
                  <input
                    id="reg-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Minimum 8 characters"
                    value={form.password}
                    onChange={handleChange('password')}
                    aria-invalid={Boolean(fieldErrors.password)}
                  />
                  <button
                    type="button"
                    className="signin-toggle-pw"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {fieldErrors.password && <small className="signin-field-error">{fieldErrors.password}</small>}

                {/* Password Strength & Guidance */}
                <div className="register-pw-guide">
                  <div className="register-strength-bar" aria-hidden="true">
                    <span className={strengthScore >= 1 ? `is-level-${strengthScore}` : ''} />
                    <span className={strengthScore >= 2 ? `is-level-${strengthScore}` : ''} />
                    <span className={strengthScore >= 3 ? `is-level-${strengthScore}` : ''} />
                  </div>
                  <div className="register-pw-meta">
                    <span className={passwordChecks.length ? 'is-met' : ''}>✓ 8+ chars</span>
                    <span className={passwordChecks.upper ? 'is-met' : ''}>✓ Uppercase</span>
                    <span className={passwordChecks.numberOrSymbol ? 'is-met' : ''}>✓ Number/symbol</span>
                    {strengthLabel && <strong className={`strength-${strengthLabel.toLowerCase()}`}>{strengthLabel}</strong>}
                  </div>
                </div>
              </div>

              <div className={`signin-field${fieldErrors.confirmPassword ? ' has-error' : ''}`}>
                <label htmlFor="reg-confirm">Confirm password *</label>
                <div className="signin-input-wrap">
                  <span className="signin-input-icon" aria-hidden="true">••</span>
                  <input
                    id="reg-confirm"
                    name="confirmPassword"
                    type={showConfirm ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={handleChange('confirmPassword')}
                    aria-invalid={Boolean(fieldErrors.confirmPassword)}
                  />
                  <button
                    type="button"
                    className="signin-toggle-pw"
                    aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                    onClick={() => setShowConfirm((prev) => !prev)}
                  >
                    {showConfirm ? 'Hide' : 'Show'}
                  </button>
                </div>
                {fieldErrors.confirmPassword && (
                  <small className="signin-field-error">{fieldErrors.confirmPassword}</small>
                )}
              </div>

              <div>
                <label className="signin-checkbox">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => {
                      setAcceptedTerms(e.target.checked);
                      if (fieldErrors.terms) setFieldErrors((prev) => ({ ...prev, terms: '' }));
                    }}
                  />
                  <span>I agree to Sernite&apos;s account &amp; privacy guidelines.</span>
                </label>
                {fieldErrors.terms && <small className="signin-field-error">{fieldErrors.terms}</small>}
              </div>

              <button
                type="submit"
                className="signin-submit-btn"
                disabled={status.type === 'loading'}
              >
                {status.type === 'loading' ? (
                  <>
                    <span className="signin-spinner" aria-hidden="true" />
                    Creating account…
                  </>
                ) : (
                  <>
                    Create account
                    <span aria-hidden="true">↗</span>
                  </>
                )}
              </button>

              {status.message && (
                <p className={`signin-status is-${status.type}`} role="alert">
                  {status.message}
                </p>
              )}
            </form>

            <GoogleSignInButton text="signup_with" label="Sign up with Google" />

            <p className="signin-footer-link">
              Already have an account? <Link to="/login">Sign in →</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
