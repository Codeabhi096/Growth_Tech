// Purpose: Provide a lightweight fetch helper with fallback for optional API calls.
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function fetchWithFallback(endpoint, fallbackData) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) return fallbackData;
    const data = await response.json();
    if (Array.isArray(data) && data.length > 0) {
      return data;
    }
    if (data?.data && Array.isArray(data.data) && data.data.length > 0) {
      return data.data;
    }
    return fallbackData;
  } catch {
    return fallbackData;
  }
}

export default { get: (endpoint) => fetch(`${API_BASE_URL}${endpoint}`).then((r) => r.json()) };
