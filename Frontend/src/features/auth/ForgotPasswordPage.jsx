// Purpose: Render Forgot Password page supporting Email OTP, Mobile OTP, and Google Sign-In.
// Key dependencies: React, React Router, OtpVerifyRow, SignInPage.css.
// State/Auth notes: Verifies OTP with purpose="reset", then navigates to /reset-password with resetToken.

import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import OtpVerifyRow from '../../components/ui/OtpVerifyRow';
import './SignInPage.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [channel, setChannel] = useState('email');
  const [target, setTarget] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [googleStatus, setGoogleStatus] = useState({ type: '', message: '' });
  const googleBtnRef = useRef(null);

  const handleVerified = (token) => {
    setResetToken(token);
    if (token) {
      navigate('/reset-password', {
        state: { channel, target: target.trim(), resetToken: token },
      });
    }
  };

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !googleBtnRef.current) return undefined;

    const handleCredentialResponse = async (response) => {
      setGoogleStatus({ type: 'loading', message: 'Signing in with Google…' });
      try {
        const res = await fetch(`${API}/auth/google`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ credential: response.credential }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || 'Google sign-in failed.');

        localStorage.setItem('sernite_token', data.token);
        localStorage.setItem('sernite_user', JSON.stringify(data.user));
        window.dispatchEvent(new Event('storage'));
        navigate(data.user?.role === 'admin' ? '/admin' : '/dashboard');
      } catch (err) {
        setGoogleStatus({ type: 'error', message: err.message });
      }
    };

    const initGoogle = () => {
      if (!window.google?.accounts?.id || !googleBtnRef.current) return;
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleCredentialResponse,
      });
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'large',
        width: 340,
      });
    };

    if (window.google?.accounts?.id) {
      initGoogle();
      return undefined;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initGoogle;
    document.body.appendChild(script);
    return undefined;
  }, [navigate]);

  const handleChannelSwitch = (nextChannel) => {
    setChannel(nextChannel);
    setTarget('');
    setResetToken('');
    setGoogleStatus({ type: '', message: '' });
  };

  return (
    <main className="signin-page">
      <div className="signin-shell">
        <section className="signin-visual" aria-label="Sernite account recovery">
          <div className="signin-visual-glow" aria-hidden="true" />
          <div className="signin-visual-top">
            <span className="signin-pill">Account Recovery</span>
            <h1>
              Reset your <em>password</em> securely.
            </h1>
            <p className="signin-visual-lede">
              Verify your identity with a 6-digit OTP on your registered email or mobile number, or connect with Google.
            </p>
          </div>
          <div className="signin-visual-foot">
            <span>OTP Verified</span>
            <span>·</span>
            <span>10-Min Expiry</span>
            <span>·</span>
            <span>Encrypted Reset</span>
          </div>
        </section>

        <section className="signin-form-panel">
          <div className="signin-form-box">
            <div className="signin-head">
              <span className="signin-eyebrow">Forgot password</span>
              <h2>Verify your email</h2>
              <p>Enter your registered email address to receive a 6-digit verification OTP.</p>
            </div>

            <div className="signin-form">
              <div className="signin-field">
                <label htmlFor="forgot-target">Registered Email address *</label>
                <div className="signin-input-wrap">
                  <span className="signin-input-icon" aria-hidden="true">@</span>
                  <input
                    id="forgot-target"
                    type="email"
                    placeholder="you@example.com"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                  />
                </div>
                <OtpVerifyRow
                  channel="email"
                  target={target}
                  purpose="reset"
                  verifiedToken={resetToken}
                  onVerified={handleVerified}
                />
              </div>

              <div style={{ borderTop: '1px solid #e4eae8', margin: '18px 0 12px', paddingTop: 16 }}>
                <p style={{ margin: '0 0 10px', fontSize: 13, color: '#52616a' }}>
                  Or access your account with Google:
                </p>
                {GOOGLE_CLIENT_ID ? (
                  <div ref={googleBtnRef} />
                ) : (
                  <button
                    type="button"
                    className="otp-btn-send"
                    style={{ width: '100%', padding: '10px 14px', fontSize: 14 }}
                    onClick={() =>
                      setGoogleStatus({
                        type: 'error',
                        message:
                          'Google Sign-In requires VITE_GOOGLE_CLIENT_ID in Frontend/.env and GOOGLE_CLIENT_ID in backend/.env.',
                      })
                    }
                  >
                    Connect with Google
                  </button>
                )}
                {googleStatus.message && (
                  <p className={`signin-status is-${googleStatus.type}`} role="alert" style={{ marginTop: 10 }}>
                    {googleStatus.message}
                  </p>
                )}
              </div>
            </div>

            <p className="signin-footer-link">
              Remembered your password? <Link to="/login">Back to Sign in →</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
