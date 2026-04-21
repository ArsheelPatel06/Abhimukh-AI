/**
 * AlertPanel.jsx
 * ---------------
 * Collapsible right-side panel showing a list of alerts.
 * Clicking an alert flies the map to that location.
 */

import { useState, useEffect, useRef } from 'react';
import { TYPE_COLOR } from '../../utils/colors.js';

const TYPE_LABEL = {
  construction: 'Construction',
  traffic:      'Transport',
  biomass:      'Biomass & Fuel Burning',
  industry:     'Industrial',
};

const SEVERITY_STYLE = {
  high:   { text: '#f87171', bg: 'rgba(239,68,68,0.1)' },
  medium: { text: '#fbbf24', bg: 'rgba(234,179,8,0.1)' },
  low:    { text: '#4ade80', bg: 'rgba(34,197,94,0.1)' },
};

export default function AlertPanel({ alerts, activeAlertId, onAlertClick, inline }) {
  const [isOpen, setIsOpen] = useState(true);
  const [sortMode, setSortMode] = useState('recent');
  const listRef = useRef(null);

  // Auto-open panel when a point is selected from the map
  useEffect(() => {
    if (activeAlertId) {
      setIsOpen(true);
    }
  }, [activeAlertId]);

  // Smooth scroll active alert into view
  useEffect(() => {
    if (isOpen && activeAlertId && listRef.current) {
      const el = listRef.current.querySelector(`[data-alert-id="${activeAlertId}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }, [isOpen, activeAlertId]);

  const sortedAlerts = [...alerts].sort((a, b) => {
    if (sortMode === 'recent') {
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    } else if (sortMode === 'oldest') {
      return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
    } else if (sortMode === 'severity') {
      const sevMap = { high: 3, medium: 2, low: 1, default: 0 };
      const aSev = sevMap[a.severity] || sevMap.default;
      const bSev = sevMap[b.severity] || sevMap.default;
      if (aSev !== bSev) return bSev - aSev;
      // fallback to recent if severity is same
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    }
    return 0;
  });

  if (!isOpen && !inline) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="
          absolute top-24 right-4 z-20
          bg-[#1c2128]/95 backdrop-blur-md
          border border-[#30363d] rounded-full
          w-12 h-12 flex items-center justify-center
          shadow-[0_4px_20px_rgba(0,0,0,0.5)]
          text-[#e6edf3] hover:bg-white/10 transition-colors
        "
        aria-label="Open alerts"
      >
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      </button>
    );
  }

  return (
    <div
      className={
        inline 
          ? "w-full h-full flex flex-col overflow-hidden"
          : "absolute top-24 z-20 left-4 right-4 md:left-auto md:right-4 w-auto md:w-80 max-h-[calc(100vh-120px)] bg-[#1c2128]/95 backdrop-blur-md border border-[#30363d] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col origin-top-right animate-slideDown"
      }
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-[#30363d] shrink-0">
        <h2 className="text-sm font-semibold text-[#e6edf3] flex items-center gap-2 uppercase tracking-wide">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-[#8b949e]">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          ALERTS
        </h2>
        
        <div className="flex items-center gap-2">
          <select 
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value)}
            className="text-[10px] bg-[#0d1017] border border-[#30363d] text-[#8b949e] rounded px-1.5 py-1 focus:outline-none focus:border-[#58a6ff] cursor-pointer appearance-none uppercase tracking-wider"
            title="Sort Alerts"
          >
            <option value="recent">Sort: Newest</option>
            <option value="oldest">Sort: Oldest</option>
            <option value="severity">Sort: Severity</option>
          </select>

          {!inline && (
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#8b949e] hover:text-[#e6edf3] transition-colors ml-2"
              aria-label="Close alerts"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* List / Table of Logs */}
      <div ref={listRef} className="flex-1 overflow-y-auto p-2 flex flex-col gap-1 custom-scrollbar bg-[#0d1017]">
        {sortedAlerts.map((alert) => {
          const typeColor = TYPE_COLOR[alert.type] ?? '#9ca3af';
          const sevStyle = SEVERITY_STYLE[alert.severity] ?? SEVERITY_STYLE.low;
          const isActive = alert.id === activeAlertId;
          
          const timeFormatted = new Intl.DateTimeFormat('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          }).format(new Date(alert.timestamp));

          return (
            <div key={alert.id} data-alert-id={alert.id} className="w-full">
              <button
                onClick={() => onAlertClick(alert)}
                className={`
                  w-full flex items-center gap-2 p-1.5 rounded border transition-all duration-200 ease-out
                  ${isActive 
                    ? 'bg-white/10 ring-1 ring-white/50 shadow-md' 
                    : 'bg-transparent border-transparent hover:bg-white/5'
                  }
                `}
              >
                {/* 1. Event Type Pill */}
                <div 
                  className="flex-none px-3 py-2 rounded items-center gap-2 flex justify-center truncate border"
                  style={{ 
                    width: '26%', 
                    backgroundColor: `${typeColor}15`, 
                    borderColor: `${typeColor}60`
                  }}
                >
                  <span className="w-2 h-2 rounded-full shrink-0 shadow-sm" style={{ background: typeColor, boxShadow: `0 0 4px ${typeColor}` }} />
                  <span className="text-[10px] font-bold uppercase tracking-wider truncate text-white drop-shadow-md">
                    {TYPE_LABEL[alert.type] ?? alert.type}
                  </span>
                </div>

                {/* 2. Address / Main Logs Detail Pill */}
                <div 
                  className="flex-1 px-3 py-2 rounded text-left truncate flex items-center border"
                  style={{ 
                    backgroundColor: `${typeColor}10`,
                    borderColor: `${typeColor}30`
                  }}
                >
                  <span className="text-[11px] text-[#e6edf3] font-medium truncate">
                    {alert.name ? `${alert.name} • Pos: ${alert.latitude.toFixed(3)}, ${alert.longitude.toFixed(3)}` : `Pos: ${alert.latitude.toFixed(3)}, ${alert.longitude.toFixed(3)}`}
                  </span>
                </div>

                {/* 3. Other Details Pill (Time, Severity) */}
                <div 
                  className="flex-none px-3 py-2 rounded flex items-center justify-between border"
                  style={{ 
                    width: '30%',
                    backgroundColor: sevStyle.bg,
                    borderColor: `${sevStyle.text}50`
                  }}
                >
                  <span 
                    className="text-[10px] font-bold uppercase tracking-widest drop-shadow-md"
                    style={{ color: sevStyle.text }}
                  >
                    {alert.severity}
                  </span>
                  <span className="text-[10px] font-mono opacity-90 font-medium" style={{ color: sevStyle.text }}>
                    {timeFormatted}
                  </span>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
