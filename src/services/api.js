const API_BASE = import.meta.env.VITE_API_URL || '/api';

/** Read stored JWT token */
export function getToken() {
  return localStorage.getItem('medislot_token');
}

/** Store or remove JWT token */
export function setToken(token) {
  if (token) localStorage.setItem('medislot_token', token);
  else localStorage.removeItem('medislot_token');
}

/**
 * Generic API fetch wrapper with JSON handling and auth header.
 */
async function request(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const error = new Error(data.error || `Request failed (${res.status})`);
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return data;
}

/* ---- Auth API ---- */

export const authApi = {
  register: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  verifyEmail: (body) => request('/auth/verify-email', { method: 'POST', body: JSON.stringify(body) }),
  resendOtp: (body) => request('/auth/resend-otp', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  me: () => request('/auth/me'),
};

/* ---- Appointments API ---- */

export const appointmentsApi = {
  requestOtp: (body) =>
    request('/appointments/request-otp', { method: 'POST', body: JSON.stringify(body) }),
  confirm: (body) =>
    request('/appointments/confirm', { method: 'POST', body: JSON.stringify(body) }),
  list: () => request('/appointments'),
  notifications: () => request('/appointments/notifications'),
};

/* ---- Contact API ---- */

export const contactApi = {
  send: (body) => request('/contact', { method: 'POST', body: JSON.stringify(body) }),
};

/* ---- Health check ---- */

export const healthCheck = () => request('/health');
