// Purpose: Standard production Cookie Consent banner with detailed explanation, Accept All, Reject Non-Essential, and Customize Preferences.
// Key dependencies: React, CookieConsentBanner.css.
// State/Auth notes: Persists consent in both a real browser cookie and localStorage (`sernite_cookie_consent`).

import React, { useEffect, useState } from 'react';
import './CookieConsentBanner.css';

const STORAGE_KEY = 'sernite_cookie_consent';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

function readSavedConsent() {
  try {
    const local = localStorage.getItem(STORAGE_KEY);
    if (local) return JSON.parse(local);
  } catch { /* ignore */ }
  try {
    const match = document.cookie.match(/(?:^|;\s*)sernite_cookie_consent=([^;]+)/);
    if (match) return JSON.parse(decodeURIComponent(match[1]));
  } catch { /* ignore */ }
  return null;
}

function persistConsent(prefs) {
  const payload = {
    necessary: true,
    functional: Boolean(prefs.functional),
    analytics: Boolean(prefs.analytics),
    updatedAt: new Date().toISOString(),
  };
  const serialized = JSON.stringify(payload);
  try {
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch { /* ignore */ }
  try {
    document.cookie = `${STORAGE_KEY}=${encodeURIComponent(serialized)}; max-age=${COOKIE_MAX_AGE}; path=/; SameSite=Lax`;
  } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent('sernite:cookie-consent', { detail: payload }));
  return payload;
}

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [functional, setFunctional] = useState(true);
  const [analytics, setAnalytics] = useState(true);

  useEffect(() => {
    const saved = readSavedConsent();
    if (!saved) {
      setVisible(true);
    } else {
      setFunctional(Boolean(saved.functional));
      setAnalytics(Boolean(saved.analytics));
    }

    const onOpen = () => {
      const current = readSavedConsent();
      if (current) {
        setFunctional(Boolean(current.functional));
        setAnalytics(Boolean(current.analytics));
      }
      setShowPrefs(true);
      setVisible(true);
    };
    window.addEventListener('sernite:open-cookies', onOpen);
    return () => window.removeEventListener('sernite:open-cookies', onOpen);
  }, []);

  if (!visible) return null;

  const handleAcceptAll = () => {
    persistConsent({ functional: true, analytics: true });
    setVisible(false);
    setShowPrefs(false);
  };

  const handleRejectNonEssential = () => {
    persistConsent({ functional: false, analytics: false });
    setVisible(false);
    setShowPrefs(false);
  };

  const handleSavePreferences = () => {
    persistConsent({ functional, analytics });
    setVisible(false);
    setShowPrefs(false);
  };

  return (
    <div
      className="ck-wrap"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and browser storage preferences"
    >
      <div className="ck-card">
        <div className="ck-main">
          <div className="ck-copy">
            <span className="ck-eyebrow">Cookies &amp; Privacy</span>
            <h2>We use cookies to keep Sernite fast and reliable.</h2>
            <p>
              We use essential cookies and browser session storage to keep you signed in securely and make forms work smoothly. With your permission, we also use functional and analytics cookies to remember your preferences and improve site performance. You can change your choice anytime.
            </p>
          </div>

          <div className="ck-actions">
            <button type="button" className="ck-btn ck-btn-primary" onClick={handleAcceptAll}>
              Accept All Cookies
            </button>
            <button type="button" className="ck-btn ck-btn-outline" onClick={handleRejectNonEssential}>
              Reject Non-Essential
            </button>
            <button
              type="button"
              className="ck-btn ck-btn-link"
              aria-expanded={showPrefs}
              onClick={() => setShowPrefs((prev) => !prev)}
            >
              {showPrefs ? 'Hide Preferences' : 'Customize Preferences'}
            </button>
          </div>
        </div>

        {showPrefs && (
          <div className="ck-prefs">
            <div className="ck-pref-row">
              <div>
                <strong>Strictly Necessary Cookies</strong>
                <p>Required for sign-in sessions, JWT authentication, security checks, and form submissions. Always active.</p>
              </div>
              <span className="ck-always">Always On</span>
            </div>

            <label className="ck-pref-row">
              <div>
                <strong>Functional &amp; Preference Cookies</strong>
                <p>Remembers your selected category filters, dashboard view preferences, and navigation choices.</p>
              </div>
              <input
                type="checkbox"
                checked={functional}
                onChange={(e) => setFunctional(e.target.checked)}
                aria-label="Toggle functional cookies"
              />
            </label>

            <label className="ck-pref-row">
              <div>
                <strong>Analytics &amp; Performance Cookies</strong>
                <p>Helps us understand page load speed and improve content clarity across desktop and mobile devices.</p>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                aria-label="Toggle analytics cookies"
              />
            </label>

            <div className="ck-prefs-foot">
              <button type="button" className="ck-btn ck-btn-primary" onClick={handleSavePreferences}>
                Save Preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
