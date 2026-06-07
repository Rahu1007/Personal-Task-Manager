/**
 * api/tasks.js
 *
 * Centralised API layer. All components import from here — never use raw
 * fetch() outside this file. If you change the base URL or add auth headers,
 * you only need to update this one file.
 *
 * BASE_URL: in dev, Vite proxies /tasks → localhost:4000
 *           in production, set VITE_API_URL env var (e.g. your Render URL)
 */

const BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/tasks`
  : "/tasks";

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || `Request failed: ${res.status}`);
  }

  return data;
}

export const api = {
  /** Fetch all tasks */
  getAll: () => request(BASE),

  /** Create a new task */
  create: (payload) =>
    request(BASE, { method: "POST", body: JSON.stringify(payload) }),

  /** Full update of a task */
  update: (id, payload) =>
    request(`${BASE}/${id}`, { method: "PUT", body: JSON.stringify(payload) }),

  /** Delete a task */
  remove: (id) => request(`${BASE}/${id}`, { method: "DELETE" }),

  /** Toggle completed flag */
  toggle: (id) => request(`${BASE}/${id}/toggle`, { method: "PATCH" }),
};
