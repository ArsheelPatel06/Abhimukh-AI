/**
 * mockPollutionData.js
 * ---------------------
 * Central mock dataset for the pollution monitoring dashboard.
 * Replace this module's exports with real API calls once the backend is ready.
 *
 * Each pollution source follows the PollutionSource schema:
 * {
 *   id:          string    – unique identifier
 *   type:        string    – 'construction' | 'traffic' | 'biomass' | 'industrial'
 *   name:        string    – human-readable label
 *   severity:    string    – 'critical' | 'high' | 'medium' | 'low'
 *   coordinates: [lng,lat] – Mapbox-compatible [longitude, latitude]
 *   description: string    – brief description of the source
 *   source:      string    – 'drone' | 'satellite' | 'manual'
 *   timestamp:   string    – ISO 8601 timestamp
 *   aqi:         number    – Air Quality Index reading (0–500)
 *   status:      string    – 'active' | 'monitoring' | 'resolved'
 * }
 */

export const POLLUTION_TYPES = {
  CONSTRUCTION: 'construction',
  TRAFFIC:      'traffic',
  BIOMASS:      'biomass',
  INDUSTRIAL:   'industrial',
};

export const SEVERITY_LEVELS = {
  CRITICAL: 'critical',
  HIGH:     'high',
  MEDIUM:   'medium',
  LOW:      'low',
};

export const DATA_SOURCES = {
  DRONE:    'drone',
  SATELLITE:'satellite',
  MANUAL:   'manual',
};

/** @type {import('../types/pollution').PollutionSource[]} */
export const mockPollutionSources = [
  {
    id: 'src-001',
    type: POLLUTION_TYPES.INDUSTRIAL,
    name: 'Andheri Industrial Cluster',
    severity: SEVERITY_LEVELS.CRITICAL,
    coordinates: [72.8479, 19.1136],
    description: 'Multiple factories emitting particulate matter and SO₂ above permissible limits.',
    source: DATA_SOURCES.SATELLITE,
    timestamp: '2026-03-27T14:30:00Z',
    aqi: 312,
    status: 'active',
  },
  {
    id: 'src-002',
    type: POLLUTION_TYPES.TRAFFIC,
    name: 'Western Express Highway Congestion',
    severity: SEVERITY_LEVELS.HIGH,
    coordinates: [72.8397, 19.0760],
    description: 'Heavy peak-hour traffic causing elevated NO₂ and CO levels.',
    source: DATA_SOURCES.DRONE,
    timestamp: '2026-03-27T09:15:00Z',
    aqi: 187,
    status: 'active',
  },
  {
    id: 'src-003',
    type: POLLUTION_TYPES.CONSTRUCTION,
    name: 'BKC Metro Expansion Site',
    severity: SEVERITY_LEVELS.HIGH,
    coordinates: [72.8656, 19.0596],
    description: 'Large-scale excavation generating PM2.5 and PM10 dust clouds.',
    source: DATA_SOURCES.DRONE,
    timestamp: '2026-03-27T11:00:00Z',
    aqi: 210,
    status: 'active',
  },
  {
    id: 'src-004',
    type: POLLUTION_TYPES.BIOMASS,
    name: 'Govandi Waste Burning',
    severity: SEVERITY_LEVELS.CRITICAL,
    coordinates: [72.9211, 19.0598],
    description: 'Illegal open burning of municipal solid waste detected near residential area.',
    source: DATA_SOURCES.SATELLITE,
    timestamp: '2026-03-27T06:45:00Z',
    aqi: 398,
    status: 'active',
  },
  {
    id: 'src-005',
    type: POLLUTION_TYPES.CONSTRUCTION,
    name: 'Dharavi Redevelopment Zone',
    severity: SEVERITY_LEVELS.MEDIUM,
    coordinates: [72.8538, 19.0392],
    description: 'Demolition activities generating moderate dust; containment systems partially effective.',
    source: DATA_SOURCES.MANUAL,
    timestamp: '2026-03-27T13:20:00Z',
    aqi: 142,
    status: 'monitoring',
  },
  {
    id: 'src-006',
    type: POLLUTION_TYPES.TRAFFIC,
    name: 'Sion Junction Bottleneck',
    severity: SEVERITY_LEVELS.MEDIUM,
    coordinates: [72.8634, 19.0430],
    description: 'Vehicle tailpipe emissions at chronically congested junction.',
    source: DATA_SOURCES.MANUAL,
    timestamp: '2026-03-27T08:00:00Z',
    aqi: 155,
    status: 'monitoring',
  },
  {
    id: 'src-007',
    type: POLLUTION_TYPES.INDUSTRIAL,
    name: 'Trombay Thermal Plant',
    severity: SEVERITY_LEVELS.HIGH,
    coordinates: [72.9423, 19.0184],
    description: 'Stack emissions exceeding CPCB norms for SOx and NOx.',
    source: DATA_SOURCES.SATELLITE,
    timestamp: '2026-03-27T12:10:00Z',
    aqi: 265,
    status: 'active',
  },
  {
    id: 'src-008',
    type: POLLUTION_TYPES.BIOMASS,
    name: 'Malad Mangrove Edge Burning',
    severity: SEVERITY_LEVELS.LOW,
    coordinates: [72.8482, 19.1878],
    description: 'Low-intensity agricultural residue burning, wind direction away from populated areas.',
    source: DATA_SOURCES.DRONE,
    timestamp: '2026-03-27T07:30:00Z',
    aqi: 89,
    status: 'monitoring',
  },
];

/**
 * Alerts derived from the most severe pollution sources.
 * In production this would come from a dedicated alerts API endpoint.
 *
 * @type {import('../types/pollution').Alert[]}
 */
export const mockAlerts = [
  {
    id: 'alrt-001',
    sourceId: 'src-004',
    title: 'Critical Biomass Burning Detected',
    message: 'AQI at 398. Illegal waste burning ongoing at Govandi. Immediate action required.',
    severity: SEVERITY_LEVELS.CRITICAL,
    coordinates: [72.9211, 19.0598],
    timestamp: '2026-03-27T06:45:00Z',
    acknowledged: false,
  },
  {
    id: 'alrt-002',
    sourceId: 'src-001',
    title: 'Industrial Cluster Exceeding Limits',
    message: 'Andheri Industrial Cluster reporting AQI 312. Satellite confirms continuous emissions.',
    severity: SEVERITY_LEVELS.CRITICAL,
    coordinates: [72.8479, 19.1136],
    timestamp: '2026-03-27T14:30:00Z',
    acknowledged: false,
  },
  {
    id: 'alrt-003',
    sourceId: 'src-007',
    title: 'Trombay Plant Stack Violation',
    message: 'Thermal plant stack emissions exceed CPCB norms. Regulatory notice dispatched.',
    severity: SEVERITY_LEVELS.HIGH,
    coordinates: [72.9423, 19.0184],
    timestamp: '2026-03-27T12:10:00Z',
    acknowledged: false,
  },
  {
    id: 'alrt-004',
    sourceId: 'src-003',
    title: 'Construction Dust Alert – BKC',
    message: 'PM2.5 levels at 210 AQI near metro construction. Dust suppression not operational.',
    severity: SEVERITY_LEVELS.HIGH,
    coordinates: [72.8656, 19.0596],
    timestamp: '2026-03-27T11:00:00Z',
    acknowledged: false,
  },
  {
    id: 'alrt-005',
    sourceId: 'src-002',
    title: 'WEH Traffic Pollution Spike',
    message: 'Morning rush hour causing AQI 187 along Western Express Highway corridor.',
    severity: SEVERITY_LEVELS.HIGH,
    coordinates: [72.8397, 19.0760],
    timestamp: '2026-03-27T09:15:00Z',
    acknowledged: true,
  },
];

/** Default map centre over Mumbai */
export const DEFAULT_MAP_CENTER = {
  longitude: 72.8777,
  latitude:  19.0760,
  zoom:      11,
};
