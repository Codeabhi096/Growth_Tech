// Purpose: Normalize VITE_API_URL so missing /api or trailing slashes never break Vercel -> Render API calls.
// Key dependencies: Vite env (import.meta.env.VITE_API_URL).
// Affects: Shared across auth, forms, dashboard, admin, and content pages.

export function normalizeApiUrl(rawUrl) {
  const fallback = 'http://localhost:5000/api';
  const trimmed = String(rawUrl || fallback).trim().replace(/\/+$/, '');
  if (!trimmed) return fallback;
  return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
}

export const API_URL = normalizeApiUrl(import.meta.env.VITE_API_URL);
export const BACKEND_ORIGIN = API_URL.replace(/\/api$/, '');
