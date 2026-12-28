// Purpose: Reusable "Continue with Google" Sign-In button using Google Identity Services (OAuth 2.0 ID token).
// Key dependencies: React, react-router-dom, GoogleSignInButton.css, backend POST /api/auth/google.
// Affects: Used on SignInPage and RegisterPage so users can authenticate with one click via their Gmail account.

import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './GoogleSignInButton.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

export default function GoogleSignInButton({ text = 'continue_with', label = 'Continue with Google' }) {
  const navigate = useNavigate();
  const googleBtnRef = useRef(null);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !googleBtnRef.current) return undefined;

    let active = true;

    const handleCredentialResponse = async (response) => {
      if (!response?.credential) {
        setStatus({ type: 'error', message: 'Google did not return a sign-in credential.' });
        return;
      }

      setStatus({ type: 'loading', message: 'Signing in with Google…' });
      try {
        const res = await fetch(`${API}/auth/google`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ credential: response.credential }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.message || 'Google sign-in failed.');
        }

        localStorage.setItem('sernite_token', data.token);
        localStorage.setItem('sernite_user', JSON.stringify(data.user));
        window.dispatchEvent(new Event('storage'));

        if (!active) return;
        setStatus({ type: 'success', message: 'Signed in with Google! Redirecting…' });
        setTimeout(() => {
          navigate(data.user?.role === 'admin' ? '/admin' : '/dashboard');
        }, 350);
      } catch (error) {
        const isNetworkError = error.message === 'Failed to fetch' || error.name === 'TypeError';
        if (active) {
          setStatus({
            type: 'error',
            message: isNetworkError
              ? 'Unable to reach the authentication server. Please try again shortly.'
              : error.message,
          });
        }
      }
    };

    const initGoogle = () => {
      if (!active || !window.google?.accounts?.id || !googleBtnRef.current) return;
      googleBtnRef.current.innerHTML = '';
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleCredentialResponse,
        ux_mode: 'popup',
      });
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'large',
        shape: 'rectangular',
        text,
        width: Math.min(360, googleBtnRef.current.offsetWidth || 340),
      });
    };

    if (window.google?.accounts?.id) {
      initGoogle();
      return () => {
        active = false;
      };
    }

    const existingScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
    if (existingScript) {
      existingScript.addEventListener('load', initGoogle);
      return () => {
        active = false;
        existingScript.removeEventListener('load', initGoogle);
      };
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.addEventListener('load', initGoogle);
    document.body.appendChild(script);

    return () => {
      active = false;
      script.removeEventListener('load', initGoogle);
    };
  }, [navigate, text]);

  return (
    <div className="google-auth-block">
      <div className="google-auth-divider" role="separator">
        <span>or</span>
      </div>

      {GOOGLE_CLIENT_ID ? (
        <div className="google-auth-btn-host" ref={googleBtnRef} />
      ) : (
        <button
          type="button"
          className="google-auth-fallback-btn"
          onClick={() =>
            setStatus({
              type: 'error',
              message:
                'Google Sign-In is not configured yet. Add VITE_GOOGLE_CLIENT_ID in Frontend/.env and GOOGLE_CLIENT_ID in backend/.env, then restart both servers.',
            })
          }
        >
          <svg className="google-auth-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.3A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.38-2.3V6.6H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.4l4.01-3.1z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.6l4.01 3.1c.95-2.84 3.6-4.95 6.72-4.95z"
            />
          </svg>
          <span>{label}</span>
        </button>
      )}

      {status.message && (
        <p className={`google-auth-status is-${status.type}`} role="alert">
          {status.message}
        </p>
      )}
    </div>
  );
}
