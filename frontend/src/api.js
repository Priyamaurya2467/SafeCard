const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function api(p, o = {}) {
  const token = localStorage.getItem('token');

  const headers = {
    ...(o.body instanceof FormData
      ? {}
      : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...o.headers
  };

  const response = await fetch(API + p, {
    ...o,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || 'Request failed');
  }

  return data;
}