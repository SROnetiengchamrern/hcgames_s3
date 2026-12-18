async function request(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  const token = localStorage.getItem('token');
  if (token) headers.Authorization = `Bearer ${token}`;
  let body = options.body;
  if (body && typeof body !== 'string') {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }
  let response;
  try {
    response = await fetch(path, { ...options, headers, body });
  } catch {
    const error = new Error('Cannot reach the server. Run npm run dev from the project folder.');
    error.status = 0;
    throw error;
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401) localStorage.removeItem('token');
    const error = new Error(data.error || 'Request failed');
    error.status = response.status;
    throw error;
  }
  return data;
}

export const api = {
  me: () => request('/api/auth/me'),
  login: (body) => request('/api/auth/login', { method: 'POST', body }),
  register: (body) => request('/api/auth/register', { method: 'POST', body }),
  forgot: (body) => request('/api/auth/forgot', { method: 'POST', body }),
  games: (category) => request(`/api/games${category ? `?category=${encodeURIComponent(category)}` : ''}`),
  game: (id) => request(`/api/games/${id}`),
  deposit: (body) => request('/api/wallet/deposit', { method: 'POST', body }),
  withdraw: (body) => request('/api/wallet/withdraw', { method: 'POST', body }),
  transfer: (body) => request('/api/wallet/transfer', { method: 'POST', body }),
  welcome: (body) => request('/api/wallet/welcome', { method: 'POST', body }),
  transactions: () => request('/api/wallet/transactions'),
  bets: () => request('/api/bets'),
  play: (body) => request('/api/play', { method: 'POST', body }),
  messages: () => request('/api/messages'),
  sendMessage: (text) => request('/api/messages', { method: 'POST', body: { text } }),
  updateProfile: (body) => request('/api/account/profile', { method: 'POST', body }),
  changePassword: (body) => request('/api/account/password', { method: 'POST', body }),
};

export function money(value) {
  return Number(value || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export const CURRENCIES = ['SGD', 'USD', 'MYR', 'THB', 'IDR', 'VND', 'KHR', 'PHP'];
