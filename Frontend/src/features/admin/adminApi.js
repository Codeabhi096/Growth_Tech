// Purpose: Provide authenticated HTTP helpers for Sernite's Admin Dashboard and CRM.
// Key dependencies: Fetch API, VITE_API_URL, localStorage JWT session.
// State/Auth notes: Attaches Bearer token from localStorage; throws on 4xx/5xx responses.

import { API_URL } from '../../config/api';

const API_BASE = API_URL;

export const getAdminToken = () => localStorage.getItem('sernite_token');

export const getAdminSession = () => {
  try {
    return JSON.parse(localStorage.getItem('sernite_user'));
  } catch {
    return null;
  }
};

export async function adminRequest(path, options = {}) {
  const token = getAdminToken();
  const headers = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${path}`, {
    cache: 'no-store',
    ...options,
    headers,
  });
  if (response.status === 204) return null;

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }
  return data;
}

export function formatAdminDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
