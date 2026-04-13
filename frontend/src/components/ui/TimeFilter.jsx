import React from 'react';

export default function TimeFilter({ value, onChange }) {
  return (
    <div className="relative flex items-center">
      <svg className="w-4 h-4 text-[#8b949e] absolute left-3 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          appearance-none bg-[#0d1117]/80 backdrop-blur-md
          border border-[#30363d] rounded-full
          pl-9 pr-8 py-2 text-sm text-[#e6edf3]
          focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]
          cursor-pointer transition-all shadow-sm
        "
      >
        <option value="all">All Time</option>
        <option value="1h">Last 1 Hour</option>
        <option value="6h">Last 6 Hours</option>
        <option value="24h">Last 24 Hours</option>
        <option value="7d">Last 7 Days</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#8b949e]">
        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
          <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
        </svg>
      </div>
    </div>
  );
}
