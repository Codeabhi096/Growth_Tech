// Purpose: Provide a clean, responsive, animated production-level Sign In page for Sernite.
// Key dependencies: React, React Router, SignInPage.css.
// State/Auth notes: Standard email/password login flow; routes user by returned account role.

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import OtpVerifyRow from '../../components/ui/OtpVerifyRow';
import GoogleSignInButton from '../../components/ui/GoogleSignInButton';
import PageHeroBackdrop from '../../components/ui/PageHeroBackdrop';
import './SignInPage.css';

import { API_URL } from '../../config/api';

const API = API_URL;

export default function SignInPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [showRecovery, setShowRecovery] = useState(false);
  const [verifyPrompt, setVerifyPrompt] = useState(null);
  const [emailToken, setEmailToken] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });

  const validateForm = () => {
    const errors = {};
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      errors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!password) {
      errors.password = 'Password is required.';
    } else if (password.length < 8) {
      errors.password = 'Password must be at least 8 characters.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });
    if (!validateForm()) return;

    setStatus({ type: 'loading', message: 'Signing in…' });
    try {
      const response = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password, rememberDevice }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 403 && data.requiresVerification) {
        setVerifyPrompt({
          email: data.email || email.trim(),
          emailVerified: Boolean(data.emailVerified),
        });
        setStatus({ type: 'error', message: data.message });
        return;
      }
      if (!response.ok) {
        throw new Error(data.message || 'Invalid email or password.');
      }
      setVerifyPrompt(null);

      localStorage.setItem('sernite_token', data.token);
      localStorage.setItem('sernite_user', JSON.stringify(data.user));
      window.dispatchEvent(new Event('storage'));
      setStatus({ type: 'success', message: 'Signed in successfully. Redirecting…' });
      setTimeout(() => {
        navigate(data.user?.role === 'admin' ? '/admin' : '/dashboard');
      }, 400);
    } catch (error) {
      const isNetworkError = error.message === 'Failed to fetch' || error.name === 'TypeError';
      setStatus({
        type: 'error',
        message: isNetworkError
          ? 'Unable to reach the authentication server right now. Please try again shortly.'
          : error.message,
      });
    }
  };

  return (
    <main className="signin-page">
      <div className="signin-shell">
        {/* Left Brand & 3D Security Shield Panel */}
        <section className="signin-visual" aria-label="Sernite secure sign in">
          <PageHeroBackdrop variant="signin" />
          <div className="signin-visual-glow" aria-hidden="true" />

          <div className="signin-visual-top">
            <span className="signin-pill">Protected Session Access</span>
            <h1>
              Access your <em>Sernite</em> workspace.
            </h1>
            <p className="signin-visual-lede">
              Sign in to continue where you left off—check active inquiries, project updates, and your account dashboard.
            </p>
          </div>

          {/* Live 3D Security Shield Animation */}
          <div className="sec3d-stage" aria-hidden="true">
            <div className="sec3d-grid-floor" />
            <div className="sec3d-orbit sec3d-orbit-outer" />
            <div className="sec3d-orbit sec3d-orbit-inner" />
            <div className="sec3d-shield-core">
              <div className="sec3d-scan-line" />
              <svg viewBox="0 0 64 64" fill="none" className="sec3d-shield-svg">
                <path
                  d="M32 6L12 14v16c0 13.5 8.5 25.2 20 28 11.5-2.8 20-14.5 20-28V14L32 6z"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="rgba(201, 222, 212, 0.08)"
                />
                <rect x="24" y="29" width="16" height="13" rx="2.5" stroke="currentColor" strokeWidth="2.2" />
                <path d="M27 29v-4a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="32" cy="35.5" r="1.8" fill="currentColor" />
              </svg>
            </div>
            <div className="sec3d-badge sec3d-badge-top">TLS Encrypted</div>
            <div className="sec3d-badge sec3d-badge-left">JWT Verified</div>
            <div className="sec3d-badge sec3d-badge-right">Role Guarded</div>
          </div>

          <div className="signin-visual-foot">
            <span>Encrypted Sign-In</span>
            <span>Session Protection</span>
            <span>24/7 Portal Access</span>
          </div>
        </section>

        {/* Right Sign In Form Panel */}
        <section className="signin-form-panel" aria-labelledby="signin-heading">
          <div className="signin-card">
            <div className="signin-card-head">
              <span className="signin-eyebrow">Account Sign In</span>
              <h2 id="signin-heading">Sign in to your account</h2>
              <p>Enter your registered email address and password to continue.</p>
            </div>

            <form className="signin-form" onSubmit={handleSubmit} noValidate>
              <div className={`signin-field${fieldErrors.email ? ' has-error' : ''}`}>
                <label htmlFor="signin-email">Email address</label>
                <div className="signin-input-wrap">
                  <span className="signin-input-icon" aria-hidden="true">@</span>
                  <input
                    id="signin-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                  />
                </div>
                {fieldErrors.email && <small className="signin-field-error">{fieldErrors.email}</small>}
              </div>

              <div className={`signin-field${fieldErrors.password ? ' has-error' : ''}`}>
                <div className="signin-label-row">
                  <label htmlFor="signin-password">Password</label>
                  <Link className="signin-forgot-btn" to="/forgot-password">
                    Forgot password?
                  </Link>
                </div>
                <div className="signin-input-wrap">
                  <span className="signin-input-icon" aria-hidden="true">••</span>
                  <input
                    id="signin-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: '' }));
                    }}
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
              </div>

              {verifyPrompt && (
                <div className="signin-recovery-box" role="region" aria-label="Account email OTP verification">
                  <strong>Verify your Email to sign in</strong>
                  {!verifyPrompt.emailVerified && (
                    <OtpVerifyRow
                      channel="email"
                      target={verifyPrompt.email}
                      purpose="login"
                      verifiedToken={emailToken}
                      onVerified={setEmailToken}
                    />
                  )}
                </div>
              )}

              {showRecovery && (
                <div className="signin-recovery-box" role="note">
                  <strong>Need help accessing your account?</strong>
                  <p>
                    Please reach out via our <Link to="/contact">Contact page</Link> with your registered email address and our team will assist you.
                  </p>
                </div>
              )}

              <label className="signin-checkbox">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                />
                <span>Keep me signed in on this device</span>
              </label>

              <button
                type="submit"
                className="signin-submit-btn"
                disabled={status.type === 'loading'}
              >
                {status.type === 'loading' ? (
                  <>
                    <span className="signin-spinner" aria-hidden="true" />
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign in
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

            <GoogleSignInButton text="signin_with" label="Sign in with Google" />

            <p className="signin-footer-link">
              Don&apos;t have an account? <Link to="/register">Create an account →</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
