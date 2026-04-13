/**
 * mapUtils.js
 * ------------
 * Utility helpers for Mapbox GL / react-map-gl interactions.
 */

/**
 * Construct a Mapbox camera fly-to options object.
 * @param {number} longitude
 * @param {number} latitude
 * @param {number} [zoom=13]
 * @param {number} [duration=1200]  animation duration in ms
 * @returns {{ center: [number,number], zoom: number, duration: number }}
 */
export function buildFlyToOptions(longitude, latitude, zoom = 13, duration = 1200) {
  return { center: [longitude, latitude], zoom, duration };
}

/**
 * Clamp a map zoom value within Mapbox's valid range.
 * @param {number} zoom
 * @returns {number}
 */
export function clampZoom(zoom) {
  return Math.max(0, Math.min(22, zoom));
}

/**
 * Format a [lng, lat] coordinate pair into a human-readable string.
 * @param {[number, number]} coordinates
 * @returns {string}  e.g. "19.0760°N, 72.8777°E"
 */
export function formatCoordinates([lng, lat]) {
  const latStr = `${Math.abs(lat).toFixed(4)}°${lat >= 0 ? 'N' : 'S'}`;
  const lngStr = `${Math.abs(lng).toFixed(4)}°${lng >= 0 ? 'E' : 'W'}`;
  return `${latStr}, ${lngStr}`;
}

/**
 * Convert an array of PollutionSource objects into a GeoJSON FeatureCollection
 * for use with Mapbox GL Source/Layer APIs.
 * @param {import('../data/mockPollutionData').PollutionSource[]} sources
 * @returns {GeoJSON.FeatureCollection}
 */
export function sourcesToGeoJSON(sources) {
  return {
    type: 'FeatureCollection',
    features: sources.map((src) => ({
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: src.coordinates,
      },
      properties: {
        id:          src.id,
        type:        src.type,
        name:        src.name,
        severity:    src.severity,
        description: src.description,
        source:      src.source,
        timestamp:   src.timestamp,
        aqi:         src.aqi,
        status:      src.status,
      },
    })),
  };
}
