import axios from 'axios';

// Base URL points to our Express backend (can be overridden via .env VITE_API_URL)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 4000,
});

// Helper to fetch data from backend with a clean fallback when backend is offline
export async function fetchWithFallback(endpoint, fallbackData) {
  try {
    const response = await api.get(endpoint);
    if (Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    }
    if (response.data?.data && Array.isArray(response.data.data) && response.data.data.length > 0) {
      return response.data.data;
    }
    return fallbackData;
  } catch {
    // Backend not running yet -> return fallback data smoothly
    return fallbackData;
  }
}

export default api;
