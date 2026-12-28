// Purpose: Render Create New Password page (/reset-password) after OTP verification.
// Key dependencies: React, React Router, SignInPage.css, RegisterPage.css.
// State/Auth notes: Requires resetToken, channel, and target in router state; calls POST /api/auth/reset-password.

import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './SignInPage.css';
import './RegisterPage.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function ResetPasswordPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { channel, target, resetToken } = location.state || {};

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const passwordChecks = useMemo(
    () => ({
      length: newPassword.length >= 8,
      upper: /[A-Z]/.test(newPassword),
      numberOrSymbol: /[0-9!@#$%^&*(),.?":{}|<>_\-+=]/.test(newPassword),
    }),
    [newPassword]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (newPassword.length < 8) {
      setStatus({ type: 'error', message: 'Password must be at least 8 characters.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setStatus({ type: 'error', message: 'Passwords do not match.' });
      return;
    }

    setStatus({ type: 'loading', message: 'Updating password…' });
    try {
      const res = await fetch(`${API}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channel, target, resetToken, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Unable to reset password.');

      setStatus({ type: 'success', message: data.message || 'Password updated! Redirecting to Sign in…' });
      setTimeout(() => navigate('/login'), 1000);
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    }
  };

  return (
    <main className="signin-page">
      <div className="signin-shell">
        <section className="signin-visual" aria-label="Sernite create new password">
          <div className="signin-visual-glow" aria-hidden="true" />
          <div className="signin-visual-top">
            <span className="signin-pill">Step 2 of 2 · Verified</span>
            <h1>
              Create a <em>new</em> password.
            </h1>
            <p className="signin-visual-lede">
              Your {channel === 'phone' ? 'mobile number' : 'email'} has been verified. Choose a strong new password for your Sernite account.
            </p>
          </div>
          <div className="signin-visual-foot">
            <span>Bcrypt Hashed</span>
            <span>·</span>
            <span>Immediate Access</span>
          </div>
        </section>

        <section className="signin-form-panel">
          <div className="signin-form-box">
            <div className="signin-head">
              <span className="signin-eyebrow">Create new password</span>
              <h2>Set your new password</h2>
              {target && <p>Resetting password for <strong>{target}</strong></p>}
            </div>

            {!resetToken ? (
              <div className="signin-recovery-box" role="alert">
                <strong>Verification required</strong>
                <p>
                  Please verify your email or mobile number with an OTP first on the{' '}
                  <Link to="/forgot-password">Forgot Password</Link> page.
                </p>
              </div>
            ) : (
              <form className="signin-form" onSubmit={handleSubmit} noValidate>
                <div className="signin-field">
                  <label htmlFor="reset-password">New password *</label>
                  <div className="signin-input-wrap">
                    <span className="signin-input-icon" aria-hidden="true">••</span>
                    <input
                      id="reset-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      placeholder="Minimum 8 characters"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="signin-toggle-pw"
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  <div className="register-pw-rules">
                    <span className={passwordChecks.length ? 'is-ok' : ''}>8+ chars</span>
                    <span className={passwordChecks.upper ? 'is-ok' : ''}>Uppercase</span>
                    <span className={passwordChecks.numberOrSymbol ? 'is-ok' : ''}>Number / Symbol</span>
                  </div>
                </div>

                <div className="signin-field">
                  <label htmlFor="reset-confirm">Confirm new password *</label>
                  <div className="signin-input-wrap">
                    <span className="signin-input-icon" aria-hidden="true">••</span>
                    <input
                      id="reset-confirm"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      placeholder="Re-enter new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="signin-submit-btn" disabled={status.type === 'loading'}>
                  {status.type === 'loading' ? 'Updating password…' : 'Save new password ↗'}
                </button>

                {status.message && (
                  <p className={`signin-status is-${status.type}`} role="alert">
                    {status.message}
                  </p>
                )}
              </form>
            )}

            <p className="signin-footer-link">
              <Link to="/login">← Back to Sign in</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
