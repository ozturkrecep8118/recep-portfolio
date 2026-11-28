const BASE = import.meta.env.VITE_API_URL || '/api';

async function req(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(opts.token ? { Authorization: `Bearer ${opts.token}` } : {}), ...(opts.headers || {}) },
    ...opts,
  });
  const text = await res.text();
  let data;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) throw new Error((data && data.error) || `İstek başarısız (${res.status})`);
  return data;
}

export const getProjects = () => req('/projects');
export const sendMessage = (payload) => req('/contact', { method: 'POST', body: JSON.stringify(payload) });
export const adminLogin = (payload) => req('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
export const adminGetProjects = (token) => req('/admin/projects', { token });
export const adminSaveProject = (payload, token) => req(payload.id ? `/admin/projects/${payload.id}` : '/admin/projects', { method: payload.id ? 'PUT' : 'POST', body: JSON.stringify(payload), token });
export const adminDeleteProject = (id, token) => req(`/admin/projects/${id}`, { method: 'DELETE', token });
export const adminMessages = (token) => req('/admin/messages', { token });
