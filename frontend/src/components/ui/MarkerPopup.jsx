/**
 * MarkerPopup.jsx
 * ----------------
 * Simple popup that appears when a pollution marker is clicked.
 * Shows: type label, severity badge, and coordinates.
 *
 * Positioned bottom-right of the map; slides up on mount.
 */

import { TYPE_COLOR } from '../../utils/colors.js';

const TYPE_LABEL = {
  construction: 'Construction Site',
  traffic:      'Traffic Hotspot',
  biomass:      'Biomass Burning',
  industry:     'Industrial Zone',
};

const SEVERITY_STYLE = {
  high:   { bg: 'rgba(239,68,68,0.15)',  text: '#f87171', border: 'rgba(239,68,68,0.35)' },
  medium: { bg: 'rgba(234,179,8,0.15)',  text: '#fbbf24', border: 'rgba(234,179,8,0.35)' },
  low:    { bg: 'rgba(34,197,94,0.15)',  text: '#4ade80', border: 'rgba(34,197,94,0.35)' },
};

/**
 * @param {{ point: object | null, onClose: () => void }} props
 */
export default function MarkerPopup({ point, onClose, inline }) {
  if (!point) return null;

  const typeColor = TYPE_COLOR[point.type] ?? '#9CA3AF';
  const sev = SEVERITY_STYLE[point.severity] ?? SEVERITY_STYLE.low;

  return (
    <div
      className={
        inline 
          ? "pointer-events-auto md:w-[320px] origin-bottom animate-slideUp"
          : "absolute bottom-6 left-4 right-4 md:left-auto md:right-[340px] z-20 md:w-[320px] origin-bottom animate-slideUp"
      }
      role="dialog"
      aria-label="Pollution marker details"
    >
      {/* Card */}
      <div
        className="overflow-hidden"
        style={{
          background: 'rgba(28,33,40,0.95)',
          backdropFilter: 'blur(16px)',
          border: '1px solid #30363d',
          borderRadius: 20,
          boxShadow: '0 12px 48px rgba(0,0,0,0.6)',
        }}
      >
        {/* Top colour stripe */}
        <div style={{ height: 4, background: typeColor }} />

        <div className="p-5">
          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            {/* Colour dot + type */}
            <div className="flex items-center gap-2">
              <span
                style={{
                  display: 'inline-block',
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: typeColor,
                  flexShrink: 0,
                  boxShadow: `0 0 10px ${typeColor}60`,
                }}
              />
              <span className="text-base font-semibold text-[#e6edf3]">
                {TYPE_LABEL[point.type] ?? point.type}
              </span>
            </div>

            {/* Close */}
            <button
              id="marker-popup-close"
              onClick={onClose}
              aria-label="Close popup"
              className="p-1.5 rounded-full text-[#8b949e] hover:text-[#e6edf3] hover:bg-white/10 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Severity badge */}
          <div className="mb-3">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                padding: '3px 10px',
                borderRadius: 99,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.05em',
                background: sev.bg,
                color: sev.text,
                border: `1px solid ${sev.border}`,
              }}
            >
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  background: sev.text,
                  display: 'inline-block',
                }}
              />
              {point.severity.toUpperCase()}
            </span>
          </div>

          {/* Coordinates */}
          <div className="text-[11px] text-[#484f58]">
            {Math.abs(point.latitude).toFixed(4)}°{point.latitude >= 0 ? 'N' : 'S'},{' '}
            {Math.abs(point.longitude).toFixed(4)}°{point.longitude >= 0 ? 'E' : 'W'}
          </div>
        </div>
      </div>
    </div>
  );
}
