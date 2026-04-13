/**
 * pollutionService.js
 * --------------------
 * Service layer for fetching pollution data.
 *
 * Currently returns mock data. Once the backend is ready:
 *   1. Set VITE_API_BASE_URL in .env.local
 *   2. Replace mock imports with the fetch calls already stubbed below.
 *   3. Remove the mock fallback paths.
 */

import {
  mockPollutionSources,
  mockAlerts,
} from '../data/mockPollutionData.js';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';

/* ─────────────────────────────────────────────
   Pollution Sources
   ───────────────────────────────────────────── */

/**
 * Fetch all pollution sources.
 * @returns {Promise<import('../data/mockPollutionData').PollutionSource[]>}
 */
export async function fetchPollutionSources() {
  if (!API_BASE) {
    // TODO: remove mock when backend is ready
    return Promise.resolve(mockPollutionSources);
  }

  const res = await fetch(`${API_BASE}/api/v1/pollution-sources`);
  if (!res.ok) throw new Error(`Failed to fetch pollution sources: ${res.status}`);
  return res.json();
}

/**
 * Fetch a single pollution source by ID.
 * @param {string} id
 * @returns {Promise<import('../data/mockPollutionData').PollutionSource>}
 */
export async function fetchPollutionSourceById(id) {
  if (!API_BASE) {
    const found = mockPollutionSources.find((s) => s.id === id);
    if (!found) throw new Error(`Source not found: ${id}`);
    return Promise.resolve(found);
  }

  const res = await fetch(`${API_BASE}/api/v1/pollution-sources/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch source ${id}: ${res.status}`);
  return res.json();
}

/* ─────────────────────────────────────────────
   Alerts
   ───────────────────────────────────────────── */

/**
 * Fetch all alerts.
 * @returns {Promise<import('../data/mockPollutionData').Alert[]>}
 */
export async function fetchAlerts() {
  if (!API_BASE) {
    return Promise.resolve(mockAlerts);
  }

  const res = await fetch(`${API_BASE}/api/v1/alerts`);
  if (!res.ok) throw new Error(`Failed to fetch alerts: ${res.status}`);
  return res.json();
}

/**
 * Acknowledge an alert by ID.
 * @param {string} alertId
 * @returns {Promise<{ success: boolean }>}
 */
export async function acknowledgeAlert(alertId) {
  if (!API_BASE) {
    console.log(`[mock] Acknowledging alert: ${alertId}`);
    return Promise.resolve({ success: true });
  }

  const res = await fetch(`${API_BASE}/api/v1/alerts/${alertId}/acknowledge`, {
    method: 'PATCH',
  });
  if (!res.ok) throw new Error(`Failed to acknowledge alert ${alertId}: ${res.status}`);
  return res.json();
}
