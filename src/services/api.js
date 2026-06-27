const API_BASE = import.meta.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

async function fetchJson(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return await res.json();
}

export async function apiGetClusters() {
  return await fetchJson(`${API_BASE}/clusters`);
}

export async function apiGetClusterById(id) {
  return await fetchJson(`${API_BASE}/clusters/${id}`);
}

export async function apiGetTimeline() {
  return await fetchJson(`${API_BASE}/timeline`);
}

export async function apiGetArticles() {
  return await fetchJson(`${API_BASE}/articles`);
}

export async function apiGetSources() {
  return await fetchJson(`${API_BASE}/sources`);
}

export async function apiGetAnalytics() {
  return await fetchJson(`${API_BASE}/analytics`);
}

export async function apiTriggerIngest() {
  return await fetchJson(`${API_BASE}/ingest/trigger`, { method: 'POST' });
}

export async function apiGetIngestStatus(jobId) {
  return await fetchJson(`${API_BASE}/ingest/status/${jobId}`);
}
