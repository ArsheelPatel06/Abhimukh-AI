/**
 * SourcePopup.jsx
 * ----------------
 * Floating detail card for a clicked pollution marker.
 * Positioned bottom-right, slides up on appear.
 */

import { getSeverityColor } from '../../utils/severityUtils.js';
import { formatCoordinates } from '../../utils/mapUtils.js';

const TYPE_LABEL = {
  construction: 'Construction Site',
  traffic:      'Traffic Congestion',
  biomass:      'Biomass Burning',
  industrial:   'Industrial Zone',
};

const SOURCE_LABEL = {
  drone:     '🚁 Drone',
  satellite: '🛰️ Satellite',
  manual:    '📋 Manual Report',
};

function formatDateTime(iso) {
  return new Date(iso).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true,
  });
}

function AqiBar({ value }) {
  const pct = Math.min(100, (value / 500) * 100);
  const hue = Math.max(0, 120 - (value / 500) * 120);
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${pct}%`, background: `hsl(${hue},80%,50%)` }}
        />
      </div>
      <span className="text-xs font-semibold text-[#e6edf3] w-7 text-right">{value}</span>
    </div>
  );
}

const SEVERITY_BADGE = {
  critical: 'bg-red-500/15 text-red-400 border-red-500/30',
  high:     'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  medium:   'bg-orange-500/15 text-orange-400 border-orange-500/30',
  low:      'bg-green-500/15 text-green-400 border-green-500/30',
};

const STATUS_COLOR = {
  active:     'text-red-400',
  monitoring: 'text-yellow-400',
  resolved:   'text-green-400',
};

export default function SourcePopup({ source, onClose }) {
  if (!source) return null;

  return (
    <div
      className="
        absolute bottom-6 right-6 z-20 w-72
        bg-[#1c2128]/95 backdrop-blur-md
        border border-[#30363d] rounded-2xl
        shadow-[0_8px_40px_rgba(0,0,0,0.6)]
        overflow-hidden
        animate-[slideUp_200ms_ease]
      "
      style={{ '--popup-color': getSeverityColor(source.severity) }}
      role="dialog"
      aria-label={`Details for ${source.name}`}
    >
      {/* Top severity stripe */}
      <div
        className="h-0.5 w-full"
        style={{ background: getSeverityColor(source.severity) }}
      />

      <div className="p-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] text-[#8b949e] bg-white/5 rounded px-1.5 py-0.5">
                {TYPE_LABEL[source.type] ?? source.type}
              </span>
              <span className={`text-[10px] font-bold border rounded px-1.5 py-0.5 ${SEVERITY_BADGE[source.severity]}`}>
                {source.severity.toUpperCase()}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-[#e6edf3] leading-snug">
              {source.name}
            </h3>
          </div>
          <button
            id="source-popup-close"
            onClick={onClose}
            aria-label="Close"
            className="text-[#484f58] hover:text-[#e6edf3] transition-colors mt-0.5 shrink-0"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Description */}
        <p className="text-xs text-[#8b949e] leading-relaxed mb-4">
          {source.description}
        </p>

        {/* AQI */}
        <div className="mb-4">
          <p className="text-[10px] text-[#8b949e] uppercase tracking-wider mb-1.5">Air Quality Index</p>
          <AqiBar value={source.aqi} />
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-y-2.5 gap-x-3 text-xs">
          {[
            { label: 'Source',    value: SOURCE_LABEL[source.source] ?? source.source },
            { label: 'Status',    value: source.status, className: STATUS_COLOR[source.status] },
            { label: 'Time',      value: formatDateTime(source.timestamp), span: true },
            { label: 'Location',  value: formatCoordinates(source.coordinates), span: true },
          ].map(({ label, value, className = 'text-[#e6edf3]', span }) => (
            <div key={label} className={span ? 'col-span-2' : ''}>
              <p className="text-[#484f58] text-[10px] mb-0.5">{label}</p>
              <p className={`font-medium capitalize ${className}`}>{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
