// Purpose: Reusable inline Email/Mobile OTP verification row for Register, Login, and Careers apply flows.
// Key dependencies: React, OtpVerifyRow.css.
// State/Auth notes: Calls POST /api/auth/send-otp and POST /api/auth/verify-otp; returns signed verificationToken.

import React, { useEffect, useState } from 'react';
import './OtpVerifyRow.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function OtpVerifyRow({
  channel,
  target,
  purpose = 'register',
  email,
  verifiedToken,
  onVerified,
  disabled = false,
}) {
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  // Reset OTP state if target changes after verification
  useEffect(() => {
    setOtpSent(false);
    setOtp('');
    setFeedback({ type: '', message: '' });
    if (verifiedToken) onVerified('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  const handleSendOtp = async () => {
    setFeedback({ type: '', message: '' });
    setBusy(true);
    try {
      const res = await fetch(`${API}/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channel, target, purpose }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Could not send OTP.');
      setOtpSent(true);
      setFeedback({ type: 'info', message: data.message || 'OTP sent.' });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp.trim()) {
      setFeedback({ type: 'error', message: 'Enter the 6-digit OTP.' });
      return;
    }
    setFeedback({ type: '', message: '' });
    setBusy(true);
    try {
      const res = await fetch(`${API}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channel, target, otp: otp.trim(), purpose, email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Invalid OTP.');
      onVerified(data.verificationToken);
      setFeedback({ type: 'success', message: data.message || 'Verified.' });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setBusy(false);
    }
  };

  if (verifiedToken) {
    return (
      <div className="otp-row otp-row-verified" role="status">
        <span className="otp-badge-ok">✓ {channel === 'email' ? 'Email' : 'Mobile'} verified</span>
      </div>
    );
  }

  return (
    <div className="otp-row">
      <div className="otp-row-controls">
        <button
          type="button"
          className="otp-btn-send"
          disabled={disabled || busy || !String(target || '').trim()}
          onClick={handleSendOtp}
        >
          {busy && !otpSent ? 'Sending…' : otpSent ? 'Resend OTP' : `Verify ${channel === 'email' ? 'Email' : 'Mobile'}`}
        </button>

        {otpSent && (
          <div className="otp-input-group">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              aria-label={`Enter ${channel} OTP`}
            />
            <button
              type="button"
              className="otp-btn-confirm"
              disabled={busy || otp.length < 6}
              onClick={handleVerifyOtp}
            >
              {busy ? 'Checking…' : 'Confirm'}
            </button>
          </div>
        )}
      </div>

      {feedback.message && (
        <p className={`otp-feedback otp-feedback-${feedback.type}`}>{feedback.message}</p>
      )}
    </div>
  );
}
