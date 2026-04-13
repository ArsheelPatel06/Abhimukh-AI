/**
 * severityUtils.js
 * -----------------
 * Helper utilities for working with pollution severity levels.
 */

/** Map severity → CSS custom-property colour token */
export const SEVERITY_COLOR_MAP = {
  critical: 'var(--severity-critical)',
  high:     'var(--severity-high)',
  medium:   'var(--severity-medium)',
  low:      'var(--severity-low)',
};

/** Map severity → hex for Mapbox layer paint props (can't use CSS vars) */
export const SEVERITY_HEX_MAP = {
  critical: '#f85149',
  high:     '#e3b341',
  medium:   '#d29922',
  low:      '#3fb950',
};

/**
 * Returns the CSS colour token for a given severity level.
 * @param {string} severity
 * @returns {string}
 */
export function getSeverityColor(severity) {
  return SEVERITY_COLOR_MAP[severity] ?? SEVERITY_COLOR_MAP.low;
}

/**
 * Returns the hex colour for a given severity level (for Mapbox).
 * @param {string} severity
 * @returns {string}
 */
export function getSeverityHex(severity) {
  return SEVERITY_HEX_MAP[severity] ?? SEVERITY_HEX_MAP.low;
}

/**
 * Returns a numeric priority value (lower = more urgent).
 * @param {string} severity
 * @returns {number}
 */
export function getSeverityPriority(severity) {
  const order = { critical: 0, high: 1, medium: 2, low: 3 };
  return order[severity] ?? 99;
}

/**
 * Sorts an array of objects by severity (most severe first).
 * @template T
 * @param {T[]} items
 * @param {(item: T) => string} severityGetter
 * @returns {T[]}
 */
export function sortBySeverity(items, severityGetter = (item) => item.severity) {
  return [...items].sort(
    (a, b) => getSeverityPriority(severityGetter(a)) - getSeverityPriority(severityGetter(b))
  );
}
